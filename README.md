# OtakuHub

Site estático de catálogo de animes, pronto para publicar no **GitHub Pages**. Não precisa de servidor, banco de dados, build ou instalação.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo `otakuhub`).
2. Envie os arquivos `index.html`, `style.css`, `script.js` e `README.md` para a raiz do repositório.
3. No repositório, entre em **Configurações → Pages**.
4. Em **Compilação e implantação**, escolha **Implantar a partir de uma ramificação**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Salvar**.
6. Aguarde alguns minutos. O GitHub mostrará o endereço público do site na própria página de Pages.

## O que já vem pronto

- Layout responsivo para celular e computador.
- Catálogo com busca, filtro por gênero e ordenação.
- Ficha de cada anime com sinopse e link para mais informações.
- Lista de favoritos salva no navegador (localStorage).
- Sem dependências, backend ou configuração de build.

## Personalizar

Edite a lista `animeData` no começo de `script.js` para adicionar ou alterar títulos, gêneros, notas, sinopses e links. As artes atuais são gradientes CSS, então o site funciona sem depender de imagens externas. Você pode substituir `art` e `color` por estilos de sua preferência.

**Observação:** o site é um catálogo/organizador. Ele não hospeda nem transmite episódios. Para assistir, use serviços oficiais e licenciados.
