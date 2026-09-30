import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'production-it-incubator.s3.eu-central-1.amazonaws.com',
                port: '',
                pathname: '/apihub-spotifun/Image/**',
            },
            {
                protocol: 'https',
                hostname: 'production-it-incubator.s3.eu-central-1.amazonaws.com',
                port: '',
                pathname: '/apihub-spotifun/Video/**',  // ← добавить
            },
            {
                protocol: 'https',
                hostname: 'i.ibb.co',
            },
            {
                protocol: 'https',
                hostname: 'api.escuelajs.co',
                port: '',
                pathname: '/**', // Разрешаем все пути внутри этого хоста
            },
        ],
    },
};

export default nextConfig;