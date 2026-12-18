'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const productData = {
  access: {
    title: '通过网页或 API 使用海外大模型',
    description: '按团队需求选择模型与接入方式，在网页端直接使用，或通过 API 接入现有业务系统。',
    features: ['智能对话与内容整理', '图像生成、图像分析与音频翻译', '海外学术资料检索']
  },
  accounts: {
    title: '管理独享订阅账号与 API 用量',
    description: '为有独立使用需求的团队提供订阅账号，并按接入方案提供相应的调用凭据。通过用量记录了解团队的实际使用情况。',
    features: ['独享订阅账号管理', '按平台支持的方式核验账号与用量', '统计 API 输入、输出 Token']
  },
  safety: {
    title: '为模型输入与输出配置内容围栏',
    description: '根据应用场景配置风险标签和审核策略，对用户输入及模型生成内容进行检测，并按策略拦截或给出安全回复。',
    features: ['识别可能操控模型行为的输入', '审核敏感或不适宜的内容', '配置关键词、风险标签与安全代答']
  },
  billing: {
    title: '人民币结算与国内发票',
    description: '按组织采购流程协助确认订阅方案与费用，支持人民币结算，并根据约定提供国内发票。',
    features: ['订阅方案与费用确认', '人民币结算', '发票与报销支持']
  }
};
const scenarioData = {
  research: {
    title: '辅助文献检索与科研资料整理',
    description: '为高校和科研院所提供海外学术资料检索与多模型工具，支持课题调研、摘要整理与跨语言阅读。',
    points: ['学术资料检索', '摘要与要点整理', '跨语言资料辅助阅读']
  },
  enterprise: {
    title: '将模型能力接入研发和办公流程',
    description: '企业团队可通过网页使用模型，也可通过 API 接入开发工具和业务应用，同时了解订阅额度与调用用量。',
    points: ['编程与文档辅助', '现有工具的 API 接入', '团队用量统计']
  },
  media: {
    title: '辅助选题、翻译与多媒体创作',
    description: '为新闻媒体与内容团队提供对话、图像和音频工具，支持前期资料整理、视觉创意和多语种内容处理。',
    points: ['选题资料与内容提纲', '图像生成与分析', '音频翻译与内容审核']
  }
};
function fillList(selector, items) {
  $(selector).replaceChildren(...items.map(text => {const li = document.createElement('li'); li.textContent = text; return li;}));
}
function activateProduct(key) {
  const data = productData[key]; if (!data) return;
  $('[id="product-title"]').textContent = data.title;
  $('#product-description').textContent = data.description;
  fillList('#product-features', data.features);
  $$('[data-product]').forEach(button => {const active = button.dataset.product === key; button.classList.toggle('active',active); button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1;});
  $('#product-panel').setAttribute('aria-labelledby',`tab-${key}`);
}
function activateScenario(key) {
  const data = scenarioData[key]; if (!data) return;
  $('#scenario-title').textContent = data.title;
  $('#scenario-description').textContent = data.description;
  fillList('#scenario-points',data.points);
  $$('[data-scenario]').forEach(button => {const active = button.dataset.scenario === key; button.classList.toggle('active',active); button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1;});
  $('#scenario-panel').setAttribute('aria-labelledby',`scene-${key}`);
}
function bindTabs(selector, attribute, activate) {
  const tabs = $$(selector);
  tabs.forEach((button,index) => {
    button.addEventListener('click', () => activate(button.dataset[attribute]));
    button.addEventListener('keydown',event => {
      let next;
      if(event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index+1)%tabs.length;
      if(event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index-1+tabs.length)%tabs.length;
      if(event.key === 'Home') next = 0;
      if(event.key === 'End') next = tabs.length-1;
      if(next !== undefined) {event.preventDefault(); activate(tabs[next].dataset[attribute]); tabs[next].focus();}
    });
  });
}
bindTabs('[data-product]','product',activateProduct);
bindTabs('[data-scenario]','scenario',activateScenario);
activateProduct('access'); activateScenario('research');
$$('[data-footer-product]').forEach(link => link.addEventListener('click',() => activateProduct(link.dataset.footerProduct)));
const menu = $('#menu-toggle');
function closeMenu() {$('#primary-nav').classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航菜单');}
menu.addEventListener('click',() => {const open = menu.getAttribute('aria-expanded') !== 'true';$('#primary-nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航菜单':'打开导航菜单');});
$$('#primary-nav a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event => {if(event.key === 'Escape') closeMenu();});
document.addEventListener('click', event => {if(!event.target.closest('.header')) closeMenu();});
window.matchMedia('(min-width: 851px)').addEventListener('change',closeMenu);
const dialog = $('#consult-dialog');
$$('[data-consult]').forEach(button => button.addEventListener('click',() => {closeMenu();$('#form-feedback').textContent = '';dialog.showModal();}));
$('#close-dialog').addEventListener('click',() => dialog.close());
dialog.addEventListener('click',event => {if(event.target !== dialog) return;const rect = dialog.getBoundingClientRect();if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();});
$('#consult-form').addEventListener('submit',event => {
  event.preventDefault();
  const form = event.currentTarget; if(!form.reportValidity()) return;
  const values = new FormData(form);
  const text = ['长沙市知学信息技术有限公司 · 咨询需求','本文件仅在您的设备生成，尚未发送给任何公司或服务器。请自行保管并通过核实后的正式渠道发送。','',`称呼：${String(values.get('name')).trim()}`,`公司 / 组织：${String(values.get('company')).trim()}`,`联系方式：${String(values.get('contact')).trim()}`,`咨询方向：${values.get('need')}`,'',`导出时间：${new Date().toLocaleString('zh-CN')}`].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');link.href = url;link.download = '知学-咨询需求.txt';document.body.append(link);link.click();link.remove();setTimeout(() => URL.revokeObjectURL(url),1000);
  $('#form-feedback').textContent = '已发起本地文件下载，请检查浏览器下载记录。需求尚未发送；请自行保管文件并通过正式渠道联系。';
});
$('#year').textContent = String(new Date().getFullYear());
$('#back-top').addEventListener('click',() => window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'}));
let scheduled = false;
function updateScroll() {
  scheduled = false; $('#back-top').classList.toggle('visible',window.scrollY > 500);
  const links = $$('#primary-nav a');let current = '#home';
  links.forEach(link => {const section = $(link.getAttribute('href')); if(section && section.getBoundingClientRect().top <= 160) current = link.getAttribute('href');});
  links.forEach(link => {const active = link.getAttribute('href') === current;link.classList.toggle('active',active);if(active) link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',() => {if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
if('IntersectionObserver' in window && !reducedMotion) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:0.08});
  $$('.reveal').forEach(element => observer.observe(element));
}
