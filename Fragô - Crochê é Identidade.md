# Fragô - Crochê é Identidade

Este é um site de portfólio/catálogo para a marca Fragô, focado em roupas de crochê com uma estética luxury e minimalista. Ele foi desenvolvido com HTML, CSS e JavaScript, e está pronto para ser publicado na Vercel.

## Como Publicar na Vercel

Siga os passos abaixo para fazer o deploy deste site na Vercel:

1.  **Crie um Repositório Git:**
    Se você ainda não tem um, crie um novo repositório no GitHub, GitLab ou Bitbucket. Por exemplo, no GitHub:
    *   Vá para [github.com/new](https://github.com/new).
    *   Dê um nome ao seu repositório (ex: `frago-site`).
    *   Clique em "Create repository".

2.  **Inicialize o Git e Envie o Código:**
    No seu terminal local, navegue até a pasta `frago-site` que contém os arquivos do site.
    ```bash
    cd /home/ubuntu/frago-site
    git init
    git add .
    git commit -m "Primeiro commit: site Fragô"
    git branch -M main
    git remote add origin <URL_DO_SEU_REPOSITORIO>
    git push -u origin main
    ```
    *Substitua `<URL_DO_SEU_REPOSITORIO>` pela URL do repositório que você criou no passo 1.*

3.  **Conecte à Vercel:**
    *   Vá para [vercel.com](https://vercel.com/) e faça login (ou crie uma conta).
    *   No painel da Vercel, clique em "Add New..." e depois em "Project".
    *   Conecte sua conta Git (GitHub, GitLab ou Bitbucket).
    *   Importe o repositório que você acabou de criar (`frago-site`).
    *   A Vercel detectará automaticamente que é um projeto de site estático. Você pode deixar as configurações de build e output como padrão.
    *   Clique em "Deploy".

4.  **Seu Site Está Online!**
    Após o deploy, a Vercel fornecerá uma URL para o seu site. Você também pode configurar um domínio personalizado, se desejar.

---

Criado com a ajuda do Manus AI.
