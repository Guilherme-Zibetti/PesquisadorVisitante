const fields = [
  { id: 'nome', label: 'Nome completo, sem abreviação:', type: 'text', wide: true },
  { id: 'documento', label: 'CPF ou Passaporte:', type: 'text' },
  { id: 'rg', label: 'RG:', type: 'text' },
  { id: 'mae', label: 'Nome da Mãe:', type: 'text', wide: true },
  { id: 'origem', label: 'Instituição de Origem:', type: 'text', wide: true },
  { id: 'nascimento', label: 'Data de nascimento:', type: 'date' },
  { id: 'sexo', label: 'Sexo:', type: 'text' },
  { id: 'nacionalidade', label: 'Nacionalidade:', type: 'text', value: 'Brasileiro' },
  { id: 'formacao', label: 'Formação - Instituição / Ano / Nível:', type: 'text', wide: true },
  { id: 'endereco', label: 'End. Residencial   (nº, complemento):', type: 'text', wide: true },
  { id: 'cep', label: 'CEP:', type: 'text' },
  { id: 'cidade', label: 'Cidade:', type: 'text' },
  { id: 'ufPais', label: 'UF/País:', type: 'text', value: 'RS / Brasil' },
  { id: 'telefone', label: 'Fone/Fax:', type: 'tel' },
  { id: 'email', label: 'Endereço Eletrônico:', type: 'email', wide: true },
  { id: 'fomento', label: 'Instituição de Fomento fonte dos recursos (Carta de aceite em anexo):', type: 'text', value: 'Rede Nacional de Ensino e Pesquisa (RNP)', wide: true },
  { id: 'unidade', label: 'Departamento, Centro Interdisciplinar ou Programa de Pós-Graduação:', type: 'text', value: 'Instituto de Informática', wide: true },
  { id: 'inicio', label: 'Início das atividades:', type: 'text', value: 'Setembro de 2026' },
  { id: 'termino', label: 'Término das Atividades:', type: 'text', value: 'Agosto de 2028' }
];

const paragraphs = [...document.querySelectorAll('p.Item_Nivel2')];
const status = document.querySelector('#formStatus');

fields.forEach((field, index) => {
  const paragraph = paragraphs[index];
  if (!paragraph) return;

  paragraph.textContent = `${field.label} `;
  const input = document.createElement('input');
  input.id = field.id;
  input.className = `term-field${field.wide ? ' wide' : ''}`;
  input.type = field.type;
  input.value = field.value || '';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', field.label.replace(/:$/, ''));
  paragraph.appendChild(input);
});

function htmlEscape(value) {
  return String(value || '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function filledDocument() {
  const clone = document.documentElement.cloneNode(true);
  clone.querySelectorAll('[data-form-ui="true"]').forEach(element => element.remove());

  fields.forEach(field => {
    const input = clone.querySelector(`#${field.id}`);
    if (!input) return;

    const value = document.querySelector(`#${field.id}`).value.trim();
    const strong = clone.ownerDocument.createElement('strong');
    strong.innerHTML = htmlEscape(value || 'Não informado');
    input.replaceWith(strong);
  });

  clone.querySelectorAll('.term-field').forEach(input => input.removeAttribute('class'));
  return `<!DOCTYPE html>\n${clone.outerHTML}`;
}

document.querySelector('#downloadHtml').addEventListener('click', () => {
  const blob = new Blob([filledDocument()], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Termo_para_pesquisador_visitante_preenchido.html';
  link.click();
  URL.revokeObjectURL(url);
  status.textContent = 'Arquivo HTML gerado com sucesso.';
});

document.querySelector('#generatePdf').addEventListener('click', () => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    status.textContent = 'Autorize janelas pop-up para gerar o PDF.';
    return;
  }

  printWindow.document.open();
  printWindow.document.write(filledDocument());
  printWindow.document.close();
  printWindow.addEventListener('load', () => printWindow.print(), { once: true });
  status.textContent = 'Na janela de impressão, selecione “Salvar como PDF”.';
});
