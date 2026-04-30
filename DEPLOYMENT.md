# 🚀 Guia Completo: Deploy Vercel + GitHub Push

Passo a passo para publicar seu portfólio na internet com Vercel e GitHub.

---

## 📋 Índice

1. [Requisitos](#requisitos)
2. [Criar Repositório GitHub](#github)
3. [Push para GitHub](#push)
4. [Deploy na Vercel](#vercel)
5. [Configurações Avançadas](#config)
6. [Troubleshooting](#troubleshooting)

---

## <a name="requisitos"></a>✅ Requisitos

- ✓ Conta GitHub (gratuita em github.com)
- ✓ Conta Vercel (gratuita em vercel.com)
- ✓ Git instalado no computador
- ✓ Projeto Next.js pronto (você já tem!)

---

## <a name="github"></a>🐙 Passo 1: Criar Repositório no GitHub

### 1.1 Acessar GitHub

1. Vá para [github.com](https://github.com)
2. Faça login ou crie uma conta (grátis)
3. Clique no **+** (canto superior direito) > **New repository**

### 1.2 Configurar Repositório

```
Repository name:  3d-scroll-portfolio
Description:      Premium 3D scroll-animated portfolio website
Visibility:       Public (para deploy gratuito na Vercel)
```

**⚠️ IMPORTANTE:** Deixe os campos vazios:
- ❌ NÃO inicialize com README
- ❌ NÃO adicione .gitignore
- ❌ NÃO adicione license

Clique em **Create repository**

### 1.3 Copiar a URL

Você verá uma tela com a URL do repositório. Copie a URL HTTPS:

```
https://github.com/SEU_USERNAME/3d-scroll-portfolio.git
```

---

## <a name="push"></a>📤 Passo 2: Push para GitHub

### 2.1 Adicionar Remote

No seu terminal PowerShell, na pasta do projeto:

```powershell
cd "c:\Users\leosc\Downloads\Brito\Projects\Site 3d\3d-scroll-website"

# Adicionar URL remota
git remote add origin https://github.com/SEU_USERNAME/3d-scroll-portfolio.git

# Verificar se adicionou corretamente
git remote -v
```

**Resultado esperado:**
```
origin  https://github.com/SEU_USERNAME/3d-scroll-portfolio.git (fetch)
origin  https://github.com/SEU_USERNAME/3d-scroll-portfolio.git (push)
```

### 2.2 Renomear Branch Principal (se necessário)

```powershell
# Renomear de "master" para "main" (padrão do GitHub)
git branch -M main
```

### 2.3 Push para GitHub

```powershell
# Primeira vez: use -u para rastrear upstream
git push -u origin main
```

**Você será solicitado a fazer login no GitHub.** Opções:

#### Opção A: Token de Acesso Pessoal (Recomendado)

1. GitHub → Settings → Developer settings → Personal access tokens
2. Clique em **Generate new token (classic)**
3. Nome: `vercel-deploy`
4. Selecione: `repo` (full control of private repositories)
5. Clique em **Generate token**
6. **COPIE o token** (você não verá novamente)
7. Cole como senha no terminal

#### Opção B: Autenticação GitHub CLI

```powershell
# Instalar GitHub CLI
choco install gh

# Fazer login
gh auth login

# Depois fazer push normalmente
git push -u origin main
```

### 2.4 Verificar Push

Vá para seu repositório no GitHub (github.com/SEU_USERNAME/3d-scroll-portfolio) e confirme que todos os arquivos foram enviados.

✅ **Status:** Se você vir todos os arquivos no GitHub, o push funcionou!

---

## <a name="vercel"></a>🎯 Passo 3: Deploy na Vercel

### 3.1 Criar Conta Vercel

1. Vá para [vercel.com](https://vercel.com)
2. Clique em **Sign Up**
3. Escolha **Continue with GitHub**
4. Autorize Vercel a acessar sua conta GitHub

### 3.2 Importar Projeto

1. Na dashboard Vercel, clique em **Add New... → Project**
2. Procure por `3d-scroll-portfolio`
3. Clique em **Import**

### 3.3 Configurar Projeto

```
Project Name:        3d-scroll-portfolio  (ou deixe automático)
Framework Preset:    Next.js              (deve detectar automaticamente)
Root Directory:      ./                   (deixe padrão)
```

**Environment Variables:** (deixe vazio por enquanto, pode adicionar depois)

Clique em **Deploy**

### 3.4 Aguardar Deploy

Você verá um progress bar. Isso leva 2-5 minutos na primeira vez.

```
✓ Building...
✓ Analyzing source code...
✓ Installing dependencies...
✓ Compiling application...
✓ Generating static assets...
✓ Deployment ready!
```

### 3.5 Acessar seu Site

Quando terminar, você verá:

```
🎉 Congratulations!
Your deployment is ready!

https://3d-scroll-portfolio.vercel.app
```

**Clique no link e veja seu site ao vivo!** 🚀

---

## <a name="config"></a>⚙️ Configurações Avançadas

### 4.1 Domínio Customizado

#### Adicionar seu próprio domínio:

1. Vercel Dashboard → Seu projeto → Settings → Domains
2. Clique em **Add Domain**
3. Digite seu domínio (ex: `seu-portfolio.com`)
4. Siga as instruções para atualizar DNS

### 4.2 Preview URLs

Toda vez que você fizer push para GitHub, Vercel cria uma **Preview URL** automática:

```
https://3d-scroll-portfolio-git-feature-name.vercel.app
```

Perfeito para testar mudanças antes de publicar na versão final!

### 4.3 Environment Variables

Se precisar adicionar variáveis (chaves de API, etc):

1. Vercel → Settings → Environment Variables
2. Adicione pares chave-valor
3. Exemplo:
   ```
   NEXT_PUBLIC_API_KEY = sua_chave_aqui
   ```

### 4.4 Analytics

Vercel fornece analytics grátis:

1. Vá para Analytics na dashboard
2. Veja: visitantes, página mais visitada, performance, etc

---

## <a name="troubleshooting"></a>🔧 Troubleshooting

### Erro: "Permission denied (publickey)"

**Causa:** Git não consegue autenticar com GitHub

**Solução:**

```powershell
# Opção 1: Usar token de acesso
git config --global credential.helper cache

# Opção 2: Usar GitHub CLI
gh auth login

# Opção 3: Resetar credenciais
git config --global --unset credential.helper
```

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"

**Causa:** Você não está na pasta correta

**Solução:**
```powershell
cd "c:\Users\leosc\Downloads\Brito\Projects\Site 3d\3d-scroll-website"
git status  # Confirme que vê "On branch main"
```

### Erro: "refusing to merge unrelated histories"

**Causa:** Repositório local e remoto não têm histórico em comum

**Solução:**
```powershell
git push -u origin main --force
```

### Deploy Vercel Falha com erro de build

**Verificar logs:**

1. Vercel → Seu projeto → Deployments
2. Clique no deployment com ❌
3. Veja "Build Logs"

**Erros comuns:**

```
Error: Cannot find module 'next'
→ Solução: npm install

Error: Port 3000 already in use
→ Solução: Vercel usa porta 3000, não é problema

Error: Image not found
→ Solução: Verifique paths de imagens em public/
```

---

## 📊 Workflow Típico de Desenvolvimento

Após fazer o setup inicial, seu workflow será:

### Para fazer mudanças:

```powershell
# 1. Criar nova branch para feature
git checkout -b feature/nova-secao

# 2. Fazer mudanças no código
# ... editar arquivos ...

# 3. Fazer commit
git add .
git commit -m "Adicionar nova seção X"

# 4. Push para GitHub
git push -u origin feature/nova-secao

# 5. Vercel cria Preview URL automaticamente
# Teste em: https://3d-scroll-portfolio-git-feature-nova-secao.vercel.app
```

### Para publicar (merge para main):

```powershell
# 1. Voltar para main
git checkout main

# 2. Fazer merge
git merge feature/nova-secao

# 3. Push para main (publica automaticamente na Vercel!)
git push origin main
```

✅ **Seu site está atualizado em ~2 minutos!**

---

## 🔐 Segurança

### Boas práticas:

- ❌ Nunca committe arquivos `.env` ou `.env.local`
- ✅ Use `.env.example` como template
- ✅ Adicione chaves de API apenas em Vercel → Environment Variables
- ✅ Use tokens com permissões mínimas

### Exemplo .env.example:

```bash
# .env.example (SEM valores reais!)
NEXT_PUBLIC_API_URL=your_api_url_here
DATABASE_URL=your_database_url_here
```

---

## 🎓 Próximas Etapas

### Após deploy:

1. ✅ Testar site em mobile
2. ✅ Configurar Google Analytics
3. ✅ Adicionar sitemap.xml
4. ✅ Otimizar SEO (meta tags, Open Graph)
5. ✅ Configurar domínio customizado

### Para mais visitors:

- Share no LinkedIn, Twitter, etc
- Adicionar Google Search Console
- Submeter ao Product Hunt (para sites premium)
- Pedir backlinks de outros portfolios

---

## 📞 Suporte

**Problemas?**

- Vercel Docs: https://vercel.com/docs
- GitHub Help: https://docs.github.com
- Next.js Docs: https://nextjs.org/docs

---

## ✨ Resumo Rápido

```powershell
# 1. GitHub
git remote add origin https://github.com/SEU_USERNAME/3d-scroll-portfolio.git
git branch -M main
git push -u origin main

# 2. Vercel
# - Vá para vercel.com
# - Clique em "New Project"
# - Selecione seu repositório GitHub
# - Clique em "Deploy"

# 3. Pronto!
# Seu site está em: https://3d-scroll-portfolio.vercel.app
```

---

**Parabéns! 🎉 Seu portfólio está no ar!**

Agora você pode:
- 🔄 Fazer mudanças localmente
- 📤 Push para GitHub
- 🚀 Vercel deploy automaticamente
- 🌐 Ver atualizações ao vivo

