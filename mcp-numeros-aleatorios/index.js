import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// O servidor apresenta suas ferramentas para um cliente MCP.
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
// stdio troca mensagens MCP pela entrada e saída padrão do processo.
await server.connect(new StdioServerTransport());
