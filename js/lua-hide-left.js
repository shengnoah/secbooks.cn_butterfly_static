/**
 * 一键隐藏侧边栏（左右栏同时隐藏，内容铺满）
 * - 点击按钮切换 html.lua-hide-aside 状态
 * - 状态持久化到 localStorage('lua-hide-aside')
 * - 兼容 pjax
 */
(function () {
  'use strict'

  var CLASS_NAME = 'lua-hide-aside'
  var STORAGE_KEY = 'lua-hide-aside'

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

  document.addEventListener('pjax:success', init)
  document.addEventListener('pjax:complete', init)
})()
