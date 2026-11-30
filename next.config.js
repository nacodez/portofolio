/** @type {import('next').NextConfig} */
module.exports = {
    // A one-page static site: build to ./out and serve it as Cloudflare static assets.
    output: 'export',
    images: { unoptimized: true },

    webpack: (config) => {
        config.module.rules.push({
            test: /\.(pdf)$/,
            use: [
                {
                    loader: 'file-loader',
                    options: {
                        publicPath: '/_next/static/files',
                        outputPath: 'static/files',
                        name: '[name].[ext]',
                        esModule: false,
                    },
                },
            ],
        });

        return config;
    },
};

