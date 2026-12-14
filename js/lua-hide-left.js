/**
 * 一键隐藏侧边栏（左右栏同时隐藏）
 * - 点击按钮切换 html.hide-aside
 * - 状态持久化到 localStorage('lua-hide-aside')
 * - 兼容 pjax：pjax 完成后重新绑定按钮
 */
(function () {
  'use strict'

  var STORAGE_KEY = 'lua-hide-aside'
  var CLASS_NAME = 'hide-aside'

  function isHidden() {
    return document.documentElement.classList.contains(CLASS_NAME)
  }

  function applyState(hidden) {
    var html = document.documentElement
    if (hidden) {
      html.classList.add(CLASS_NAME)
    } else {
      html.classList.remove(CLASS_NAME)
    }
  }

  function toggle() {
    var next = !isHidden()
    applyState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
    } catch (e) {}
  }

  function bind() {
    var btn = document.getElementById('lua-hide-left-btn')
    if (!btn) return
    // 避免重复绑定
    if (btn.__luaHideAsideBound) return
    btn.__luaHideAsideBound = true
    btn.addEventListener('click', toggle)
  }

  function init() {
    // 恢复持久化状态
    var saved = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch (e) {}
    if (saved === '1') {
      applyState(true)
    }
    bind()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }

  // 兼容 pjax：每次 pjax 完成后重新绑定按钮（按钮可能被重新渲染）
  document.addEventListener('pjax:success', init)
  document.addEventListener('pjax:complete', init)
})()
