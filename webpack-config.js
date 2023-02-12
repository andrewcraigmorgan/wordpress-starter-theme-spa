const path = require('path')
const is_production = process.env.NODE_ENV === 'production'
const TerserJSPlugin = require('terser-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const { VueLoaderPlugin } = require('vue-loader')
const webpack = require('webpack')
const fs = require('fs')
LodashModuleReplacementPlugin = require('lodash-webpack-plugin')

const injected_variables = [
    './variables.less',
    '../chop/styles/base/mixins.less',
    '../chop/styles/base/reset.less',
    './styles/font.less'
];

// Configuration object.
module.exports = {
    devtool: is_production ? false : 'source-map',
    // Create the entry points.
    // One for frontend and one for the admin area.
    entry: {
        // frontend and admin will replace the [name] portion of the output config below.
        frontend: ['./src/front/front-index.js'],
        admin: ['./src/admin/admin-index.js']
    },

    // Create the output files.
    // One for each of our entry points.
    output: {
        // [name] allows for the entry object keys to be used as file names.
        filename: 'js/[name].js',
        // Specify the path to the JS files.
        path: __dirname + '/min',
    },
    // add optimization for js and css if in production
    optimization: {
        minimize: is_production,
        minimizer: [
            new TerserJSPlugin({}),
            new CssMinimizerPlugin()
        ],
    },
    // Setup a loader to transpile down the latest and great JavaScript so older browsers
    // can understand it.
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
                exclude: /node_modules/
            },
            {
                test: /\.less$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader', // translates CSS into CommonJS
                    {
                        loader: "less-loader",
                        options: {
                            additionalData: (content, loaderContext) => {
                                const { resourcePath, rootContext } = loaderContext
                                const relativePath = path.relative(rootContext, resourcePath)
                                console.log(relativePath)
                                if (relativePath !== 'src/admin/admin.less') {
                                    injected_variables.forEach((item) => {
                                        content = fs.readFileSync(item) + content
                                    })
                                }
                                return content
                            },
                        },
                    },
                ],
            },
            {
                test: /.s?css$/,
                use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
            },
            {
                test: /\.vue$/,
                loader: 'vue-loader'
            },
            {
                test: /\.(jpe?g|svg|png|gif|ico|eot|ttf|woff2?)(\?v=\d+\.\d+\.\d+)?$/i,
                type: 'asset/resource',
            },
        ]
    },
    plugins: [
        new MiniCssExtractPlugin(),
        new VueLoaderPlugin(),
        new webpack.optimize.ModuleConcatenationPlugin(),
        new LodashModuleReplacementPlugin,
        new webpack.DefinePlugin({
            // Drop Options API from bundle
            __VUE_OPTIONS_API__: true,
            __VUE_PROD_DEVTOOLS__ : false,
        }),
    ],
    resolve: {
        modules: [
            path.resolve(__dirname, './node_modules'),
        ],
        alias: {
            vue: path.resolve(__dirname, './node_modules/vue/dist/vue.esm-bundler.js'),
        }
    },
    externals: {
        jquery: 'jQuery',
    },
    stats: {
        assets: false,
        modules: false,
        entrypoints: false,
        hash: false,
        version: false,
        builtAt: false,
        colors: true,
    },
}
