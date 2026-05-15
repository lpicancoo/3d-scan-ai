# 3D Scan AI

![Hero Visual](/hero-3d.png)

O **3D Scan AI** é uma plataforma moderna projetada para transformar fotos e vídeos de objetos reais em modelos 3D otimizados utilizando técnicas avançadas de fotogrametria e inteligência artificial.

## 🚀 Tecnologias Utilizadas

- **Next.js 15+** (App Router)
- **TypeScript**
- **Tailwind CSS** (Estilização Premium)
- **Framer Motion** (Animações)
- **Lucide React** (Ícones)

## 📂 Estrutura do Projeto

```text
3D-Scan-AI/
├── public/              # Ativos estáticos (imagens, ícones)
├── src/
│   ├── app/             # Rotas e layout principal
│   │   ├── globals.css  # Estilos globais e design system
│   │   ├── layout.tsx   # Estrutura base da aplicação
│   │   └── page.tsx     # Landing page principal
│   ├── components/      # Componentes modulares e reutilizáveis
│   │   ├── Navbar.tsx   # Barra de navegação
│   │   ├── UploadArea.tsx # Zona de upload com drag-and-drop
│   │   └── WorkflowSection.tsx # Explicação visual do processo
│   └── lib/             # Utilitários e configurações
├── package.json         # Dependências e scripts
└── tsconfig.json        # Configuração do TypeScript
```

## 🛠️ Como Executar

Siga os passos abaixo para rodar o projeto localmente:

1. **Clone o repositório** (ou entre na pasta do projeto).
2. **Instale as dependências**:
   ```bash
   npm install
   ```
3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```
4. **Acesse no navegador**:
   Abra [http://localhost:3000](http://localhost:3000) para ver o resultado.

## 🧪 Como Testar o Upload e Processamento (Etapa 2)

O fluxo de upload e extração de frames está funcional. Para testar:
1. Acesse a aplicação.
2. Selecione ou arraste imagens e vídeos (MP4/MOV).
3. Verifique os previews e os status "Selecionado".
4. Clique em **"Processar modelo 3D"**.
5. Você será levado para a tela de sessão onde poderá acompanhar o upload e a extração.

### ⚠️ Dependência do FFmpeg
Para que a extração de frames de vídeo funcione, você precisa ter o **FFmpeg** instalado no seu sistema e disponível nas variáveis de ambiente.
- Se não estiver instalado, a aplicação exibirá uma mensagem de erro na tela de sessão ao tentar processar vídeos.

### 📁 Onde os arquivos são salvos?
Os arquivos enviados e os frames extraídos são salvos na pasta `/uploads` na raiz do projeto:
- `uploads/[id-da-sessao]/`: Arquivos originais.
- `uploads/[id-da-sessao]/frames/`: Frames extraídos dos vídeos.

## 📈 Funcionalidades Atuais

- [x] Landing Page Responsiva
- [x] Design System Dark Mode Premium
- [x] Área de Upload com Drag-and-Drop
- [x] Previews de imagens e vídeos no cliente
- [x] Tela de Sessão de Processamento com fluxo simulado
- [x] Suporte a múltiplos formatos (JPG, PNG, WEBP, MP4, MOV)
- [x] Listagem de arquivos com tamanho e remoção individual
- [x] Seção explicativa do fluxo de processamento 3D

## 🔮 Próximas Etapas

- Implementação do backend real (API Routes) para persistência de arquivos.
- Integração com FFmpeg para extração real de frames.
- Integração com motor de fotogrametria.
- Geração e visualização de malhas 3D (Mesh) no navegador.
- Exportação de arquivos nos formatos STL, OBJ e GLB.

---
Desenvolvido com ❤️ por Antigravity.
