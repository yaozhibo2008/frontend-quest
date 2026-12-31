// 把 React 运行时挂到预览页全局，保证离线也能渲染 JSX
import * as React from 'react'
import * as ReactDOM from 'react-dom/client'

window.React = React
window.ReactDOM = ReactDOM
