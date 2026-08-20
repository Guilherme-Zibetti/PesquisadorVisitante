# Termo para Pesquisador Visitante

Formulário eletrônico para preenchimento do **Termo de Permissão de Uso e Responsabilidade para Pesquisador Visitante** da Universidade Federal do Rio Grande do Sul (UFRGS).

O formulário permite gerar uma versão preenchida em **HTML** ou **PDF**.

## Funcionalidades

- Preenchimento dos dados diretamente no navegador.
- Campos institucionais previamente preenchidos, com possibilidade de edição.
- Geração de um arquivo HTML contendo os dados informados.
- Geração de PDF por meio da função de impressão do navegador.
- Funcionamento inteiramente local, sem envio ou armazenamento dos dados em servidor.
- Compatibilidade com publicação estática no GitHub Pages.

## Como preencher o formulário

1. Acesse a página publicada no GitHub Pages em: [**Formulário do Termo para Pesquisador Visitante**](https://guilherme-zibetti.github.io/PesquisadorVisitante/).
2. Preencha os campos da seção **Dados Pessoais do Solicitante**:
   - nome completo;
   - CPF ou passaporte;
   - RG;
   - nome da mãe;
   - instituição de origem;
   - data de nascimento;
   - sexo;
   - nacionalidade;
   - formação;
   - endereço residencial;
   - CEP;
   - cidade;
   - UF e país;
   - telefone;
   - endereço eletrônico.
3. Confira os campos da seção **Caracterização de Origem e Estrutura de Vínculo na UFRGS**:
   - instituição de fomento;
   - unidade de acolhida na UFRGS;
   - início das atividades;
   - término das atividades.
4. Revise atentamente as informações antes de gerar o documento.

Alguns campos institucionais são apresentados com valores previamente preenchidos. Eles podem ser alterados quando necessário.

## Como gerar o arquivo HTML

1. Após preencher e revisar o formulário, vá até o final da página.
2. Clique em **Gerar HTML**.
3. O navegador fará o download do arquivo `Termo_para_pesquisador_visitante_preenchido.html`.
4. Abra o arquivo baixado para conferir o documento preenchido.

O HTML gerado é independente do formulário: os campos e os botões são removidos, permanecendo apenas o documento institucional com os dados informados.

## Como gerar o arquivo PDF

1. Após preencher e revisar o formulário, vá até o final da página.
2. Clique em **Gerar PDF**.
3. Uma nova janela será aberta com o documento preenchido e a caixa de impressão do navegador.
4. Em **Destino** ou **Impressora**, selecione **Salvar como PDF**.
5. Recomenda-se utilizar as seguintes configurações:
   - tamanho do papel: **A4**;
   - escala: **100%** ou **Padrão**;
   - orientação: **Retrato**;
   - cabeçalhos e rodapés do navegador: **desativados**;
   - gráficos de segundo plano: **ativados**.
6. Clique em **Salvar** e escolha a pasta de destino.

Caso a nova janela não seja aberta, autorize temporariamente as janelas pop-up para a página do formulário e tente novamente.

## Privacidade e tratamento dos dados

O formulário é executado inteiramente no navegador. Os dados preenchidos:

- não são enviados para servidores;
- não são armazenados em banco de dados;
- não são compartilhados com terceiros;
- são utilizados somente para gerar os arquivos HTML e PDF no dispositivo do usuário.

Ao atualizar ou fechar a página, os dados não salvos poderão ser perdidos. Por isso, gere o arquivo desejado antes de encerrar o navegador.

## Executar o projeto localmente

Não é necessário instalar programas, dependências ou servidor web.

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em um navegador atualizado.

## Estrutura do projeto

```text
.
├── index.html   # Template institucional e estrutura do formulário
├── app.js       # Campos dinâmicos e geração dos arquivos HTML e PDF
├── styles.css   # Estilos dos campos e dos botões de geração
└── README.md    # Instruções de utilização e publicação
```

## Observações

- Confira a exatidão dos dados antes de gerar o documento.
- O PDF deve ser revisado antes de ser encaminhado para assinatura.

## Acessar o formulário

[**Acessar o formulário do Termo para Pesquisador Visitante**](https://guilherme-zibetti.github.io/PesquisadorVisitante/)