const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  context: path.resolve(__dirname, "src"),
  entry: {
    main: "./index.js",
    admin: path.resolve(__dirname, "admin/admin.js"),
  },
  output: {
    filename: "./js/[name].js",
    path: path.resolve(__dirname, "dist"),
  },

  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [
          MiniCssExtractPlugin.loader,
          { loader: "css-loader", options: { url: false } },
        ],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "src/index.html"),
      filename: "index.html",
      chunks: ["main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "admin/table.html"),
      filename: "admin/table.html",
      chunks: ["admin"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "admin/index.html"),
      filename: "admin/index.html",
      chunks: ["admin"],
    }),
    new MiniCssExtractPlugin({
      filename: "css/[name].css",
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, "db"),
          to: path.resolve(__dirname, "dist/db"),
        },
        {
          from: path.resolve(__dirname, "src/images"),
          to: path.resolve(__dirname, "dist/images"),
        },
        {
          from: path.resolve(__dirname, "admin/img"),
          to: path.resolve(__dirname, "dist/admin/img"),
        },
        {
          from: path.resolve(__dirname, "admin/fonts"),
          to: path.resolve(__dirname, "dist/fonts"),
        },
      ],
    }),
  ],
  devServer: {
    hot: true,
    static: {
      directory: "./dist",
      watch: true,
    },
  },
};
