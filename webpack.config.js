import path from 'path';
import { fileURLToPath } from 'url';

// Em projetos "type: module", o Node não libera o __dirname automaticamente.
// Estas duas linhas servem para o Webpack saber onde é a pasta raiz do seu projeto.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
};