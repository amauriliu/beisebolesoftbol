/**
 * Beisebol & Softbol Brasil — recebe cadastros do formulário do site.
 * 1) Abra https://script.google.com/ e crie um projeto.
 * 2) Cole este arquivo em Code.gs e execute setup() uma vez.
 * 3) Implante como Aplicativo da Web: executar como você; acesso: qualquer pessoa.
 * 4) Copie a URL /exec e cadastre-a na Vercel como GOOGLE_APPS_SCRIPT_URL.
 */
const EMAIL_DESTINO = "nuvemsuporteremoto@gmail.com";
const NOME_PLANILHA = "Cadastros de equipes - Beisebol & Softbol Brasil";
const ABA = "Solicitações";

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SPREADSHEET_ID");
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create(NOME_PLANILHA);
    props.setProperty("SPREADSHEET_ID", ss.getId());
  }
  let sheet = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Data de envio","Nome da equipe","Modalidade","Estado","Cidade","Rede social","Site","Responsável","E-mail do responsável","Telefone","Informações adicionais","Status"]);
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,12).setFontWeight("bold").setBackground("#0b2030").setFontColor("#ffffff");
    sheet.autoResizeColumns(1,12);
  }
  Logger.log("Planilha criada/configurada: " + ss.getUrl());
  return ss.getUrl();
}

function doPost(e) {
  try {
    const data = JSON.parse((e.postData && e.postData.contents) || "{}");
    if (!data.teamName || !data.state || !data.city || !data.responsible || !data.email) {
      return json({ok:false,error:"Campos obrigatórios ausentes."});
    }
    const id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (!id) return json({ok:false,error:"Execute setup() antes de receber cadastros."});
    const ss = SpreadsheetApp.openById(id);
    const sheet = ss.getSheetByName(ABA);
    sheet.appendRow([new Date(),data.teamName,data.modality||"",data.state,data.city,data.social||"",data.website||"",data.responsible,data.email,data.phone||"",data.details||"","Pendente de revisão"]);
    const subject = "Novo cadastro de equipe: " + data.teamName;
    const body = "Uma nova equipe foi enviada pelo diretório.\n\n" +
      "Equipe: " + data.teamName + "\nModalidade: " + (data.modality||"") +
      "\nCidade/UF: " + data.city + "/" + data.state + "\nRede social: " + (data.social||"") +
      "\nSite: " + (data.website||"") + "\nResponsável: " + data.responsible +
      "\nE-mail: " + data.email + "\nTelefone: " + (data.phone||"") +
      "\nInformações: " + (data.details||"") + "\n\nPlanilha: " + ss.getUrl();
    MailApp.sendEmail(EMAIL_DESTINO,subject,body);
    return json({ok:true});
  } catch(err) {
    return json({ok:false,error:String(err)});
  }
}
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
