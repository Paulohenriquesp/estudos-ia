# Meu primeiro servidor MCP: números aleatórios

Este projeto usa Node.js e o SDK oficial do MCP para disponibilizar duas ferramentas:

- `gerar_numero_aleatorio`: recebe `minimo` e `maximo` e sorteia um inteiro dentro do intervalo, incluindo os dois limites. Os valores aceitos vão de -1.000.000.000 a 1.000.000.000.
- `gerar_numero_ate_limite`: recebe somente `limite` e sorteia um inteiro de 1 até esse valor, incluindo o limite. Por exemplo, com limite 100, o resultado fica entre 1 e 100. O limite deve ser um inteiro entre 1 e 1.000.000.000.

## Como funciona

1. Um aplicativo compatível com MCP inicia este programa como um processo local.
2. O cliente descobre a ferramenta e os parâmetros que ela aceita.
3. Quando solicitada, a ferramenta executa a função em `index.js` e devolve o resultado ao cliente.
4. A comunicação usa **stdio**: entrada e saída padrão do processo. Por isso, não use `console.log` no servidor: a saída padrão é reservada para mensagens MCP. Para depuração, use `console.error`.

MCP é a forma de comunicação; o sorteio em si é feito por código JavaScript. Este exemplo usa `Math.random()`, adequado para estudos, mas não para segurança ou sorteios que exijam aleatoriedade criptográfica.

## Instalar e testar

Requisito: Node.js 18 ou superior. No PowerShell, dentro desta pasta:

```powershell
npm install
npm run inspector
```

Abra o endereço informado pelo Inspector. Na interface, conecte-se ao servidor, abra **Tools**, selecione `gerar_numero_aleatorio`, informe por exemplo `minimo = 1` e `maximo = 100` e execute a ferramenta. Para testar a segunda versão, selecione `gerar_numero_ate_limite`, informe `limite = 100` e execute. O Inspector pode solicitar a instalação do seu pacote na primeira execução.

`npm start` inicia o servidor diretamente, mas ele fica aguardando um cliente MCP; não é um programa interativo de terminal. Pressione Ctrl+C para encerrar.

## Conectar a um aplicativo MCP

O formato exato depende do aplicativo. Uma configuração comum para um servidor local é:

```json
{
  "mcpServers": {
    "numeros-aleatorios": {
      "command": "node",
      "args": ["C:\\Users\\Paulo Henrique\\Desktop\\estudos-ia\\mcp-numeros-aleatorios\\index.js"]
    }
  }
}
```

Consulte a documentação do seu aplicativo para saber onde salvar essa configuração e reinicie-o se necessário. Depois, experimente pedir: “gere um número aleatório de 1 a 100”.

Documentação: [servidores no SDK oficial](https://ts.sdk.modelcontextprotocol.io/server) e [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector).
