/** @type {import('next').NextConfig} */
const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // 性能优化配置
  reactStrictMode: true,
  // 启用静态导出（如果需要）
  // output: 'export',
  // 配置静态页面生成
  experimental: {
    // 优化图像加载
    // optimizeCss: true,
    // 优化字体加载
    // fontOptimization: true,
  },
  // 自定义 Webpack 配置以优化构建
  webpack: (config, { isServer }) => {
    // 启用代码分割
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          // 将 React 相关库打包到单独的 vendor chunk
          reactVendor: {
            test: /[\\/]node_modules[\\/](react|react-dom|next)[\\/]/,
            name: 'react-vendor',
            chunks: 'all',
          },
          // 将其他第三方库打包到单独的 vendor chunk
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
      // 启用模块合并
      concatenateModules: false,
      // 启用作用域提升
      sideEffects: true,
    };

    // 服务端配置
    if (!isServer) {
      config.optimization.runtimeChunk = true;
    }

    return config;
  },
  // 自定义 Babel 配置
  // babel: {
  //   presets: [
  //     ['next/babel', {
  //       'preset-react': {
  //         runtime: 'automatic',
  //       },
  //     }],
  //   ],
  // },
}

module.exports = withNextIntl(nextConfig)
