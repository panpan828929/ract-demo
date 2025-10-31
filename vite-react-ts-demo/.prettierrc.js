module.exports = {
  // 每行最大字符数,超过此宽度会自动换行
  printWidth: 100,
  // 缩进使用的空格数
  tabWidth: 2,
  // 是否使用 tab 进行缩进,false 表示使用空格
  useTabs: false,
  // 是否在语句末尾添加分号
  semi: true,
  // 是否使用单引号代替双引号
  singleQuote: true,
  // 对象属性是否需要引号:'as-needed' 表示仅在需要时添加引号
  quoteProps: 'as-needed',
  // JSX 中是否使用单引号,false 表示使用双引号
  jsxSingleQuote: false,
  // 多行时是否在末尾添加逗号:'all' 表示在所有可能的地方添加尾随逗号
  trailingComma: 'all',
  // 对象字面量的花括号内是否添加空格
  bracketSpacing: true,
  // 箭头函数参数是否始终使用括号:'always' 表示始终使用括号
  arrowParens: 'always',
  // 换行符类型:'lf' 表示使用 Unix 风格的换行符(\n)
  endOfLine: 'lf',
};
// prettier --write .