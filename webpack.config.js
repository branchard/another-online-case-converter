const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (env, argv) => {
    const isDev = argv.mode !== 'production';
    // Cannot use 'contenthash' when hot reloading is enabled.
    const hash = argv.hot ? '[hash]' : '[contenthash]';

    return {
        entry: [
            'react-hot-loader/patch',
            './src/index.ts'
        ],
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: `[name].${hash}.js`
        },
        module: {
            rules: [
                {
                    test: /\.ts(x)?$/,
                    use: [
                        'ts-loader'
                    ],
                    exclude: /node_modules/
                },
                {
                    test: /\.scss$/,
                    use: [
                        {
                            loader: MiniCssExtractPlugin.loader,
                            options: {
                                hmr: isDev
                            }
                        },
                        {
                            loader: 'css-loader',
                            options: {
                                sourceMap: true
                            }
                        },
                        {
                            loader: 'sass-loader',
                            options: {
                                sourceMap: true
                            }
                        }
                    ]
                }
            ]
        },
        resolve: {
            extensions: [
                '.tsx',
                '.ts',
                '.js'
            ],
            alias: {
                'react-dom': '@hot-loader/react-dom'
            }
        },
        devServer: {
            port: 8080
        },
        devtool: isDev ? 'inline-source-map' : 'source-map',
        plugins: [
            new HtmlWebpackPlugin({
                template: './src/index.html'
            }),
            new MiniCssExtractPlugin({
                filename: argv.hot ? '[name].css' : '[name].[contenthash].css'
            })
        ],
        optimization: {
            runtimeChunk: 'single',
            splitChunks: {
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendors',
                        chunks: 'all'
                    }
                }
            }
        }
    };
};
