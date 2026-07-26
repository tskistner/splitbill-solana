# SplitBill Solana

MVP para dividir uma conta entre várias pessoas e pagar a parte de cada um em **SOL** na **Solana Devnet**, com conversão automática usando cotação pública em BRL.

Projeto criado para o desafio do workshop **Superteam Brasil**.

## Como funciona

O usuário informa o valor da conta em reais — que é a forma como normalmente dividimos uma conta. O app consulta a cotação atual do SOL, converte automaticamente o valor para SOL e realiza o pagamento na Solana Devnet.

Não há backend, banco de dados ou cadastro. A única validação de identidade é a conexão da carteira.

## Passo a passo

1. Conecte a **Phantom Wallet** (Devnet).
2. Informe o valor total da conta em reais e o número de pessoas.
3. O app calcula quanto cada pessoa paga em BRL e o equivalente em SOL na cotação do momento.
4. Clique em **Pagar minha parte** para enviar uma transferência on-chain para a carteira destino configurada.
5. Após confirmação, veja a assinatura da transação e o link para o **Solana Explorer**.

## Tecnologias

- React + Vite + TypeScript
- TailwindCSS
- React Router
- Lucide Icons
- Solana Wallet Adapter + `@solana/web3.js`
- ESLint + Prettier
- Deploy: Vercel

## Estrutura de pastas

```text
src/
  components/     # UI reutilizável (Header, Card, SplitBillCard, etc.)
  pages/          # HomePage (tela única)
  hooks/          # useSplitBill, useSolPrice, usePayment, useToast
  services/       # walletService, solanaService, priceService
  utils/          # format, validation, split, explorer
  config/         # solana.ts (rede, RPC, carteira destino)
  types/          # Tipos TypeScript
  providers/      # Wallet Provider (Phantom + Devnet)
```

## Como instalar

```bash
git clone <seu-repositorio>
cd splitbill-solana
npm install
cp .env.example .env
```

## Como executar

```bash
npm run dev
```

Abra a URL exibida no terminal (geralmente `http://localhost:5173`).

Build de produção:

```bash
npm run build
npm run preview
```

## Configurar a carteira destino

Edite `.env` (ou variáveis na Vercel):

```env
VITE_RECEIVER_WALLET=SUA_CARTEIRA_SOLANA_AQUI
```

Também é possível alterar o fallback em `src/config/solana.ts` (`RECEIVER_WALLET`), mas o recomendado é usar variável de ambiente.

**Importante:** use uma carteira **Devnet** que você controla para receber os pagamentos de teste.

## Devnet vs Mainnet

Variáveis em `.env`:

| Variável | Devnet (padrão) | Mainnet |
|----------|------------------|---------|
| `VITE_SOLANA_NETWORK` | `devnet` | `mainnet-beta` |
| `VITE_RPC_URL` | `https://api.devnet.solana.com` | RPC mainnet confiável (Helius, QuickNode, etc.) |

Após trocar a rede, reconecte a Phantom na mesma rede e use SOL real apenas em mainnet.

## Deploy na Vercel

1. Faça push do projeto para o GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Framework preset: **Vite**.
4. Adicione as variáveis de ambiente (`VITE_*`) iguais ao `.env`.
5. Deploy.

O arquivo `vercel.json` já configura rewrite SPA para o React Router.

## SOL de teste (Devnet)

- **Faucet oficial Solana:** https://faucet.solana.com/
- Selecione **Devnet**, informe o endereço da sua Phantom e solicite SOL.

Configure a Phantom em **Settings → Developer Settings → Testnet mode** (Devnet).

## Scripts úteis

```bash
npm run lint
npm run format
```

## Licença

MIT — use livremente para o desafio e estudos.
