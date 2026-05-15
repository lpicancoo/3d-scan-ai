# Estrutura do Projeto - 3D Scan AI

Abaixo está a descrição detalhada da estrutura de pastas e a função de cada diretório/arquivo principal:

- **`.next/`**: Gerado automaticamente pelo Next.js durante o build/desenvolvimento.
- **`node_modules/`**: Dependências do projeto instaladas via npm.
- **`public/`**: Contém arquivos públicos que podem ser acessados diretamente pela URL.
  - `hero-3d.png`: Imagem principal gerada para a seção Hero.
- **`src/`**: Código fonte principal da aplicação.
  - **`app/`**: Utiliza o App Router do Next.js.
    - `globals.css`: Define o design system, variáveis de cor (dark mode), utilitários e fontes.
    - `layout.tsx`: O "envelope" da aplicação, contém o Navbar e define metadados de SEO.
    - `page.tsx`: Página inicial que compõe as seções da landing page.
  - **`components/`**: Componentes React modulares.
    - `Navbar.tsx`: Navegação fixa com efeito de vidro (glassmorphism).
    - `UploadArea.tsx`: Gerencia o estado dos arquivos selecionados, valida formatos e exibe a lista.
    - `WorkflowSection.tsx`: Exibe os cards informativos sobre o processo de geração 3D.
- **`package.json`**: Lista de dependências e scripts de execução (`dev`, `build`, `start`).
- **`tailwind.config.ts`**: Configurações customizadas do Tailwind (cores, extensões de tema).
- **`tsconfig.json`**: Configurações do compilador TypeScript.
