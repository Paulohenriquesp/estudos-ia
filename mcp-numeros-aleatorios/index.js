import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import express from 'express';
import { z } from 'zod';

// Cada requisição recebe seu próprio servidor MCP.
function criarServidor() {
const server = new McpServer({ name: 'numeros-aleatorios', version: '1.0.0' });

server.registerTool(
  'gerar_numero_aleatorio',
  {
    description: 'Gera um número inteiro aleatório entre mínimo e máximo, incluindo os limites.',
    inputSchema: {
      minimo: z.number().int().min(-1000000000).max(1000000000).describe('Limite inferior, incluindo este valor'),
      maximo: z.number().int().min(-1000000000).max(1000000000).describe('Limite superior, incluindo este valor'),
    },
  },
  async ({ minimo, maximo }) => {
    if (minimo > maximo) {
      return { isError: true, content: [{ type: 'text', text: 'O mínimo deve ser menor ou igual ao máximo.' }] };
    }
    const numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
    return { content: [{ type: 'text', text: `Número sorteado: ${numero}` }] };
  },
);

// Versão simplificada: o intervalo sempre começa em 1.
server.registerTool(
  'gerar_numero_ate_limite',
  {
    description: 'Gera um número inteiro aleatório de 1 até o limite informado, incluindo o limite.',
    inputSchema: {
      limite: z.number().int().min(1).max(1000000000).describe('Limite superior do sorteio, entre 1 e 1.000.000.000'),
    },
  },
  async ({ limite }) => {
    const numero = Math.floor(Math.random() * limite) + 1;
    return { content: [{ type: 'text', text: `Número sorteado: ${numero}` }] };
  },
);
  return server;
}

const app = express();
app.use(express.json());

// Abrir a URL no navegador faz uma requisição GET, não uma chamada MCP.
app.get('/mcp', (req, res) => {
  res.set('Allow', 'POST');
  res.status(405).json({
    jsonrpc: '2.0',
    error: { code: -32000, message: 'Use um cliente MCP com transporte Streamable HTTP para se conectar a este endereço.' },
    id: null,
  });
});

// O transporte sem estado trata cada requisição de forma independente.
app.post('/mcp', async (req, res) => {
  const server = criarServidor();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => {
    transport.close();
    server.close();
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error('Erro ao processar requisição MCP:', error);
    if (!res.headersSent) {
      res.status(500).json({ jsonrpc: '2.0', error: { code: -32603, message: 'Erro interno do servidor' }, id: null });
    }
  }
});

app.listen(3000, '127.0.0.1', () => {
  console.log('Servidor MCP disponível em http://localhost:3000/mcp');
});
