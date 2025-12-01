# 🚀 Guia de Deploy na Vercel

## Passo a Passo Completo

### 1️⃣ Criar Conta na Vercel

1. Acesse: https://vercel.com
2. Clique em **Sign Up**
3. Escolha fazer login com:
   - GitHub (recomendado)
   - GitLab
   - Bitbucket
   - Email

---

### 2️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Crie um novo repositório (pode ser privado)
3. **NÃO** inicialize com README

4. No seu computador, abra o terminal nesta pasta e execute:

```bash
git init
git add .
git commit -m "Sistema de gerenciamento de colaboradores"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

---

### 3️⃣ Criar Banco de Dados Postgres na Vercel

1. Acesse o dashboard da Vercel: https://vercel.com/dashboard
2. Clique em **Storage** no menu lateral
3. Clique em **Create Database**
4. Selecione **Postgres**
5. Preencha:
   - **Database Name:** `user-management-db` (ou qualquer nome)
   - **Region:** Escolha a região mais próxima (ex: Washington D.C. para Brasil)
6. Clique em **Create**
7. ✅ Pronto! O banco foi criado

---

### 4️⃣ Fazer Deploy do Projeto

1. No dashboard da Vercel, clique em **Add New...** > **Project**
2. Clique em **Import** no repositório que você criou
3. Configure o projeto:
   - **Framework Preset:** Next.js (detectado automaticamente)
   - **Root Directory:** `./` (deixe como está)
   - **Build Command:** `next build` (já preenchido)
   - **Output Directory:** `.next` (já preenchido)

4. **Adicione as variáveis de ambiente:**
   - Clique em **Environment Variables**
   - Adicione:
     ```
     Nome: JWT_SECRET
     Valor: minha-chave-super-secreta-123-mudar-em-producao
     ```
   - ⚠️ **IMPORTANTE:** Use uma chave aleatória forte em produção!

5. Clique em **Deploy**
6. Aguarde o build (1-3 minutos)

---

### 5️⃣ Conectar o Banco de Dados ao Projeto

1. Após o deploy, vá em **Settings** do projeto
2. Clique em **Storage** no menu lateral
3. Clique em **Connect Store**
4. Selecione o banco Postgres que você criou
5. Clique em **Connect**
6. ✅ As variáveis de ambiente do banco serão adicionadas automaticamente!

---

### 6️⃣ Inicializar o Banco de Dados

1. Acesse a URL do seu projeto (ex: `https://seu-projeto.vercel.app`)
2. Adicione `/api/init-db` na URL:
   ```
   https://seu-projeto.vercel.app/api/init-db
   ```
3. Você verá uma mensagem:
   ```json
   {
     "success": true,
     "message": "Database initialized successfully"
   }
   ```
4. ✅ Banco inicializado! Tabelas criadas e admin master cadastrado.

---

### 7️⃣ Acessar o Sistema

1. Acesse: `https://seu-projeto.vercel.app`
2. Faça login com:
   - **Email:** `admin@sistema.com`
   - **Senha:** `admin123`
3. 🎉 **Pronto! Sistema funcionando!**

---

## 🔄 Atualizações Futuras

Sempre que você fizer alterações no código:

```bash
git add .
git commit -m "Descrição da alteração"
git push
```

A Vercel fará o deploy automaticamente! 🚀

---

## ⚠️ Checklist de Segurança

Após o primeiro deploy:

- [ ] Alterar a senha do admin master
- [ ] Trocar o `JWT_SECRET` por uma chave forte
- [ ] Verificar se o banco está na região correta
- [ ] Testar todas as funcionalidades
- [ ] Criar backup do banco (opcional)

---

## 🐛 Problemas Comuns

### "Database connection failed"
**Solução:** Verifique se o banco Postgres foi conectado ao projeto em Settings > Storage

### "JWT_SECRET is not defined"
**Solução:** Adicione a variável de ambiente JWT_SECRET em Settings > Environment Variables

### "Table does not exist"
**Solução:** Acesse `/api/init-db` para criar as tabelas

### Página em branco
**Solução:** 
1. Vá em Deployments
2. Clique no último deployment
3. Veja os logs para identificar o erro

---

## 📞 Links Úteis

- Dashboard Vercel: https://vercel.com/dashboard
- Documentação: https://vercel.com/docs
- Suporte: https://vercel.com/support

---

## 🎯 Próximos Passos

Após o deploy bem-sucedido:

1. ✅ Altere a senha padrão
2. ✅ Crie um Admin de Cadastro para testar
3. ✅ Cadastre alguns colaboradores
4. ✅ Teste todas as funcionalidades
5. ✅ Configure um domínio customizado (opcional)

**Domínio customizado:**
- Vá em Settings > Domains
- Adicione seu domínio
- Configure o DNS conforme instruções

---

Pronto! Seu sistema está no ar! 🚀
