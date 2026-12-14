/**
 * 一键隐藏侧边栏（左右栏同时隐藏）
 * - 复用主题自带的 hide-aside class 与 aside-status 存储机制
 * - 与主题右下角自带的「单栏/双栏切换」按钮状态完全同步
 * - 兼容 pjax：pjax 完成后重新绑定按钮
 */
(function () {
  'use strict'

  var CLASS_NAME = 'hide-aside'
  var STORAGE_KEY = 'aside-status' // 与主题 hideAsideBtn 共用，保证两个按钮状态一致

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
      // 与主题 saveToLocal.set('aside-status', ...) 保持同样的 key 与语义
      localStorage.setItem(STORAGE_KEY, next ? 'hide' : 'show')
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
    // 状态恢复由主题头部内联脚本完成（读取 aside-status 并加 hide-aside）
    // 这里只需绑定按钮即可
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
