# Meu primeiro servidor MCP: números aleatórios

Este projeto usa Node.js, Express e o SDK oficial do MCP para disponibilizar duas ferramentas:

- `gerar_numero_aleatorio`: sorteia um inteiro entre `minimo` e `maximo`, incluindo os limites. Os valores aceitos vão de -1.000.000.000 a 1.000.000.000.
- `gerar_numero_ate_limite`: sorteia um inteiro de 1 até `limite`, incluindo o limite. O limite deve ser um inteiro entre 1 e 1.000.000.000.

O Express recebe requisições HTTP na porta 3000. O middleware `express.json()` interpreta o corpo JSON e o transporte Streamable HTTP do SDK encaminha as mensagens MCP para as ferramentas em `/mcp`. O servidor opera sem sessões: cada requisição é independente.

O sorteio usa `Math.random()`, adequado para estudos, mas não para segurança ou sorteios que exijam aleatoriedade criptográfica.

## Instalar e testar

Requisito: Node.js 18 ou superior. No PowerShell, dentro desta pasta:

```powershell
npm install
npm start
```

Em outro terminal, execute `npm run inspector`. No Inspector, selecione **Streamable HTTP**, informe `http://localhost:3000/mcp` e conecte-se. Em **Tools**, selecione uma das ferramentas e informe seus parâmetros. Pressione Ctrl+C no terminal do servidor para encerrá-lo.

Abrir `/mcp` diretamente no navegador envia uma requisição GET. Como este servidor sem sessões recebe as mensagens MCP por POST, ele responde com uma orientação e o status 405; use o Inspector ou outro cliente MCP para chamar as ferramentas.

## Conectar a um aplicativo MCP

Configure o cliente para usar o transporte **Streamable HTTP** e a URL `http://localhost:3000/mcp`. O formato da configuração depende do aplicativo. O servidor escuta apenas conexões locais.

Documentação: [servidores no SDK oficial](https://ts.sdk.modelcontextprotocol.io/server) e [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector).
