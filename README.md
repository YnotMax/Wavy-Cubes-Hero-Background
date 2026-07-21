# Wavy Cubes 3D — Hero Background Interativo

Um componente de fundo 3D interativo e responsivo construído com **React**, **Three.js** e **Tailwind CSS**. Apresenta ondas procedurais de elementos geométricos (cubos, cilindros ou esferas), partículas 3D e resposta a cliques/toques com propagação de ondas em tempo real.

---

## 🌟 Funcionalidades

- **Design Responsivo & Isolamento do Hero**: O fundo 3D fica restrito à seção Hero (`h-screen overflow-hidden`), permitindo a rolagem suave da página sem sobrecarregar a GPU quando fora da tela.
- **Modos Claro e Escuro (Light/Dark Theme)**: Alternância instantânea de temas com esquemas de cores e iluminação calibrados para contraste perfeito em fundos claros ou escuros.
- **Ripples e Interações ao Clicar/Tocar**: Toques ou cliques geram ondas de choque multicoloridas que se propagam pela grade 3D.
- **Catálogo de Presets**: Predefinições visuais prontas (EnergIA Light, Solar Gold, Smart Grid 5G, Eco Efficiency, BESS Battery, Clean Hydro).
- **Painel de Controle Flutuante**: Ajuste em tempo real de densidade da grade, velocidade, amplitude, frequência espacial, tipo de câmera (Isométrica ou Perspectiva 3D), metalicidade, rugosidade e efeitos do cursor.

---

## 🚀 Arquitetura & Estrutura do Projeto

```text
├── src/
│   ├── components/
│   │   └── WavyCubesBackground.tsx  # Componente 3D WebGL em Three.js (InstancedMesh)
│   ├── App.tsx                      # Controlador da aplicação, estados e Painel de Ajustes
│   ├── index.css                    # Estilos globais e Tailwind CSS (@import "tailwindcss")
│   └── main.tsx                     # Ponto de entrada do React
├── index.html                       # HTML principal
├── package.json                     # Dependências do projeto
└── README.md                        # Documentação do projeto
```

---

## ⚡ Otimizações de Desempenho & Mobile (60 FPS)

O projeto foi projetado do zero para garantir alta taxa de quadros (60 FPS) mesmo em dispositivos móveis e smartphones de entrada.

### 1. **Batching com `THREE.InstancedMesh`**
Em vez de instanciar centenas de objetos individuais no Three.js (o que geraria centenas de chamadas de desenho/draw calls), utilizamos `InstancedMesh`. Toda a grade de até 2.000 cubos é renderizada em **uma única chamada de desenho**.

### 2. **Loop de Animação Zero-GC (Garbage Collection)**
Para evitar engasgos por alocação contínua de memória durante o loop de 60 FPS:
- Reutilizamos objetos estáticos de cores (`THREE.Color`), vetores (`THREE.Vector3`) e matrizes (`THREE.Matrix4`).
- Não há instanciação de novos objetos dentro do `requestAnimationFrame`.

### 3. **Throttling Dinâmico para Dispositivos Móveis**
Detectamos hardware móvel para aplicar adaptações automáticas:
- **Pixel Ratio Limitado**: Em telas Retina/4K de celulares, o `devicePixelRatio` é limitado a no máximo `1.25x` (evita superaquecimento e estrangulamento térmico da GPU).
- **Sombras Leves**: Sombras de alta intensidade (`PCFSoftShadowMap`) são desativadas em mobile, aumentando a performance em até 200%.
- **Partículas Ajustadas**: A camada de poeira/faíscas 3D reduz a contagem de partículas em mobile de 450 para 140.

### 4. **Eventos Nativos Não-Bloqueantes**
- Uso de propriedades CSS `touch-action: none` e manipuladores de evento com `{ passive: true }`, garantindo que gestos de rolagem na página ocorram sem gargalos no thread principal da UI.

### 5. **Recuperação de Perda de Contexto WebGL**
- Event listeners para `webglcontextlost` e `webglcontextrestored` garantem que, se a GPU do dispositivo sofrer pressão de memória, a aplicação se recupere graciosamente sem travar a aba do navegador.

---

## 💻 Como Integrar no seu Projeto

Para utilizar o `WavyCubesBackground` em qualquer aplicação React:

```tsx
import WavyCubesBackground, { WaveParams } from './components/WavyCubesBackground';

const defaultParams: WaveParams = {
  gridSize: 36,
  speed: 1.2,
  frequency: 0.15,
  amplitude: 2.0,
  spacing: 1.1,
  themeName: 'energia_light',
  interaction: 'ripple',
  cameraType: 'orthographic',
  wireframe: false,
  cubeShape: 'box',
  metalness: 0.1,
  roughness: 0.25,
  colorShift: false,
  sparks: true
};

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* 1. Canvas 3D ao Fundo */}
      <div className="absolute inset-0 z-0">
        <WavyCubesBackground params={defaultParams} />
      </div>

      {/* 2. Conteúdo da sua Marca por Cima */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl font-extrabold text-slate-900">Seu Título Aqui</h1>
        <p className="mt-4 text-slate-600">Descrição do seu produto ou serviço.</p>
      </div>
    </section>
  );
}
```

---

## 🛠️ Requisitos & Instalação

```bash
# Clone o repositório
git clone https://github.com/usuario/wavy-cubes-3d.git

# Entre no diretório
cd wavy-cubes-3d

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para utilizar, modificar e integrar no seu site.
