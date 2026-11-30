/**
 * Convites para 10 avaliadores — código-fonte de desenvolvimento.
 * NÃO execute na planilha oficial antes da homologação e autorização da equipe.
 * Dados pessoais e tokens jamais devem ser colocados no repositório.
 * Todas as funções administrativas terminam com "_" e não são expostas por google.script.run.
 */
const GRUPOS_SHEET = 'GrupoProjetos';
const AVALIADORES_SHEET = 'Avaliadores';
const CABECALHO_GRUPOS = ['grupo','id_projeto'];
const CABECALHO_AVALIADORES = ['email','grupo','hash_codigo','estado','criado_em','enviado_em'];

function criarAbaConvites_(ss, nome, colunas) {
  let sh=ss.getSheetByName(nome);
  if(!sh){sh=ss.insertSheet(nome);sh.getRange(1,1,1,colunas.length).setValues([colunas]);sh.setFrozenRows(1);}
  const existente=sh.getRange(1,1,1,colunas.length).getValues()[0];
  if(colunas.some((c,i)=>existente[i]!==c))throw new Error('Cabeçalho inesperado em '+nome);
  return sh;
}

/** Preparação independente de votos, códigos e envios. Executar uma vez em homologação. */
function prepararGruposAvaliacao_(){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const ss=SpreadsheetApp.openById(prop_('SPREADSHEET_ID'));
    const sh=criarAbaConvites_(ss,GRUPOS_SHEET,CABECALHO_GRUPOS);
    criarAbaConvites_(ss,AVALIADORES_SHEET,CABECALHO_AVALIADORES);
    if(sh.getLastRow()>1)throw new Error('Os grupos já existem. Não sobrescrevi a divisão.');
    const projetos=ss.getSheetByName(SHEETS.projetos).getDataRange().getValues().slice(1);
    const nacional=projetos.filter(p=>p[2]==='Mostra Nacional').map(p=>String(p[0])).sort();
    const extensao=projetos.filter(p=>p[2]==='Mostra de Extensão').map(p=>String(p[0])).sort();
    if(nacional.length!==24||extensao.length!==22||new Set([...nacional,...extensao]).size!==46)
      throw new Error('Catálogo diferente de 24 nacionais e 22 de extensão.');
    const linhas=[];
    nacional.forEach((id,i)=>linhas.push([i%2===0?'A':'B',id]));
    extensao.forEach((id,i)=>linhas.push([i%2===0?'A':'B',id]));
    if(linhas.filter(r=>r[0]==='A').length!==23||linhas.filter(r=>r[0]==='B').length!==23)
      throw new Error('Divisão inválida.');
    sh.getRange(2,1,linhas.length,2).setValues(linhas);
    return 'Grupos A e B preparados: 23 projetos em cada um (12 NAC e 11 EXT). Nenhum código enviado.';
  }finally{lock.releaseLock();}
}

/** A autorização do código para o projeto é verificada no servidor. */
function codigoAutorizadoParaProjeto_(ss,hash,id_projeto){
  const shA=ss.getSheetByName(AVALIADORES_SHEET), shG=ss.getSheetByName(GRUPOS_SHEET);
  if(!shA||!shG)throw new Error('Sistema de avaliadores não configurado.');
  const avaliador=shA.getDataRange().getValues().slice(1).find(r=>r[2]===hash&&r[3]==='ENVIADO');
  if(!avaliador)return false;
  return shG.getDataRange().getValues().slice(1).some(r=>r[0]===avaliador[1]&&r[1]===id_projeto);
}

/**
 * Requer propriedade privada AVALIADORES_EMAILS_JSON com JSON de 10 e-mails únicos.
 * Índices 0..4 pertencem ao grupo A, 5..9 ao grupo B.
 * Executar somente após preparar grupos, validar endereços e confirmar autorização.
 * Tokens são enviados exclusivamente por e-mail e não são gravados em texto puro.
 * A função jamais é executada automaticamente em deploy.
 */
function emitirConvitesAvaliadores_(){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const ss=SpreadsheetApp.openById(prop_('SPREADSHEET_ID'));
    const grupos=ss.getSheetByName(GRUPOS_SHEET);
    const avaliadores=criarAbaConvites_(ss,AVALIADORES_SHEET,CABECALHO_AVALIADORES);
    if(!grupos)throw new Error('Execute prepararGruposAvaliacao_ primeiro.');
    const mapa=grupos.getDataRange().getValues().slice(1);
    const ids=new Set(mapa.map(r=>r[1]));
    if(mapa.length!==46||ids.size!==46||mapa.filter(r=>r[0]==='A').length!==23||mapa.filter(r=>r[0]==='B').length!==23)
      throw new Error('Grupos inválidos. Nenhum convite enviado.');
    if(avaliadores.getLastRow()>1)throw new Error('Já existe distribuição. Não reenviei códigos nem criei duplicatas.');
    const codigos=ss.getSheetByName(SHEETS.codigos);
    const existentes=new Set(codigos.getDataRange().getValues().slice(1).map(r=>r[0]));
    const raw=PropertiesService.getScriptProperties().getProperty('AVALIADORES_EMAILS_JSON');
    if(!raw)throw new Error('Configure AVALIADORES_EMAILS_JSON nas propriedades privadas do script.');
    let emails;
    try{emails=JSON.parse(raw);}catch(e){throw new Error('Lista de e-mails não é JSON válido.');}
    if(!Array.isArray(emails)||emails.length!==10||emails.some(e=>typeof e!=='string'||! /^[^ @]+@[^ @]+[.][^ @]+$/.test(e.trim())))
      throw new Error('Cadastre exatamente 10 e-mails válidos.');
    emails=emails.map(e=>e.trim().toLowerCase());
    if(new Set(emails).size!==10)throw new Error('Existem e-mails duplicados.');
    if(MailApp.getRemainingDailyQuota()<10)throw new Error('Cota diária insuficiente. Nenhum convite enviado.');
    const enviados=[];
    for(let i=0;i<10;i++){
      const grupo=i<5?'A':'B';
      const codigo=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');
      const hash=sha256_(codigo);
      if(existentes.has(hash))throw new Error('Colisão de código; distribuição interrompida.');
      existentes.add(hash);
      codigos.appendRow([hash,true,new Date()]);
      avaliadores.appendRow([emails[i],grupo,hash,'PENDENTE',new Date(),'']);
      const linha=avaliadores.getLastRow();
      try{
        const corpo='Você recebeu acesso ao Universo IF Avalia.\n' +
          'Seu grupo: '+grupo+' (23 projetos).\n' +
          'Código individual de avaliação: '+codigo+'\n' +
          'Catálogo: https://anaclaracunhasanthos-gif.github.io/aula12.11/\n' +
          'Não compartilhe este código. Ele permite avaliar cada projeto autorizado somente uma vez.';
        MailApp.sendEmail({to:emails[i],subject:'Universo IF Avalia — acesso individual',body:corpo,name:'Universo IF Avalia'});
        avaliadores.getRange(linha,4).setValue('ENVIADO');
        avaliadores.getRange(linha,6).setValue(new Date());
        enviados.push(i+1);
      }catch(err){
        // A situação de entrega deve ser revisada antes de emitir qualquer substituição.
        const linCodigo=codigos.getLastRow();
        codigos.getRange(linCodigo,2).setValue(false);
        avaliadores.getRange(linha,4).setValue('FALHA_REVISAR');
        throw new Error('Falha no envio '+(i+1)+'. Alguns convites anteriores podem ter sido entregues. Verifique a aba privada, sem executar novamente.');
      }
    }
    return 'Convites processados para '+enviados.length+' avaliadores; confira as entregas na aba privada.';
  }finally{lock.releaseLock();}
}
