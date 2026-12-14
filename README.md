# PlastiDoc

A aplicação Next.js fica na pasta `plastidoc/`.

## Executar localmente

Use Node.js 22.12 ou superior (linha 22), ou Node.js 24 ou superior.

```sh
cd plastidoc
npm ci
npm run setup:demo
npm run dev
```

Abra http://localhost:3000. O painel está em http://localhost:3000/dashboard.

O comando `setup:demo` solicita um e-mail e uma senha e configura a conta local
de demonstração. Ele grava somente o hash da senha e uma chave de sessão em
`plastidoc/.env.local`, que não é versionado, e preserva uma conta já configurada.
O login valida as credenciais no servidor; a sessão dura oito horas. O botão
**Sair** encerra a sessão, e as páginas do painel exigem autenticação.

## Documentos e exportação

O fluxo de nova descrição inclui identificação do paciente, prontuário, data e
horário, instituição, médico/CRM, anestesia, equipe e indicação. Na revisão, o
texto e as observações podem ser editados antes de preparar o documento final.
Informações não preenchidas são identificadas como não informadas.

A prévia e os documentos do histórico oferecem download de PDF A4 com fontes
incorporadas e paginação, impressão somente do documento e cópia do texto
completo. O botão WhatsApp permite enviar o texto e compartilhar o arquivo PDF
pelo menu nativo em navegadores compatíveis. Nos demais, é possível baixar o
PDF para anexá-lo à conversa. A escolha do contato e o envio ficam com o usuário.

As alterações e os documentos preparados nesta demonstração permanecem apenas
na tela atual; baixe o PDF para guardar uma cópia. Eles não são gravados no
histórico nem enviados automaticamente a serviços externos.

## Verificar e compilar

Na pasta da aplicação:

```sh
npm run typecheck
npm run build
npm start
```

O cliente Prisma é gerado automaticamente na instalação. Para usar o PostgreSQL,
configure `DATABASE_URL` em `plastidoc/.env`. As telas atuais usam dados de
demonstração; a persistência das descrições e o cadastro de múltiplos usuários
ainda não estão integrados. O acesso local não inclui autenticação em duas etapas.
