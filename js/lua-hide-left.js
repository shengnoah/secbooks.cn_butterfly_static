/**
 * 侧边栏控制
 * 1) #lua-hide-left-btn（右下角圆形）：隐藏/显示左右边栏
 *    - 切换 html.lua-hide-aside，持久化 localStorage('lua-hide-aside')
 *    - 隐藏后内容默认居中 80%，可配合拉伸按钮铺满
 * 2) #hide-aside-btn（右侧设置区「单栏和双栏切换」）：拉伸/还原内容宽度
 *    - 仅在边栏已隐藏（lua-hide-aside 存在）时生效
 *    - 切换 html.lua-fullwidth，持久化 localStorage('lua-fullwidth')
 *    - 阻止主题默认的 hide-aside toggle（该 class 在本项目语义已变）
 * - 兼容 pjax
 */
(function () {
  'use strict'

  var HIDE_CLASS = 'lua-hide-aside'
  var FULL_CLASS = 'lua-fullwidth'
  var HIDE_KEY = 'lua-hide-aside'
  var FULL_KEY = 'lua-fullwidth'

  function has(cls) {
    return document.documentElement.classList.contains(cls)
  }

  function setClass(cls, on) {
    var html = document.documentElement
    if (on) html.classList.add(cls)
    else html.classList.remove(cls)
  }

  function setStore(key, val) {
    try { localStorage.setItem(key, val ? '1' : '0') } catch (e) {}
  }
  function getStore(key) {
    try { return localStorage.getItem(key) } catch (e) { return null }
  }

  // 1) 隐藏/显示边栏
  function toggleAside() {
    var next = !has(HIDE_CLASS)
    setClass(HIDE_CLASS, next)
    setStore(HIDE_KEY, next)
  }

  // 2) 拉伸/还原内容宽度（仅边栏隐藏时生效）
  function toggleFull() {
    if (!has(HIDE_CLASS)) return // 边栏未隐藏时不处理
    var next = !has(FULL_CLASS)
    setClass(FULL_CLASS, next)
    setStore(FULL_KEY, next)
  }

  function bindHide() {
    var btn = document.getElementById('lua-hide-left-btn')
    if (!btn || btn.__luaHideBound) return
    btn.__luaHideBound = true
    btn.addEventListener('click', toggleAside)
  }

  function bindFull() {
    var btn = document.getElementById('hide-aside-btn')
    if (!btn || btn.__luaFullBound) return
    btn.__luaFullBound = true
    // 在捕获阶段拦截，阻止主题 #rightside 委托触发 hideAsideBtn（toggle 坏掉的 hide-aside）
    btn.addEventListener('click', function (e) {
      e.stopPropagation()
      toggleFull()
    }, true)
  }

  function init() {
    // 恢复持久化状态
    if (getStore(HIDE_KEY) === '1') setClass(HIDE_CLASS, true)
    if (getStore(FULL_KEY) === '1') setClass(FULL_CLASS, true)
    bindHide()
    bindFull()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }

  document.addEventListener('pjax:success', init)
  document.addEventListener('pjax:complete', init)
})()
