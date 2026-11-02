import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, ImagePlus, RotateCcw, ShieldCheck, Sparkles, X } from 'lucide-react'
import ServiceIcon from './ServiceIcon.jsx'

const presets = {
  jd: { name: '京东', image: './merchants/jd.jpg', product: '京东-订单编号', receiver: '财付通支付科技有限公司' },
  pdd: { name: '拼多多平台商户', image: './merchants/pdd.png', product: '商户单号', receiver: '拼多多平台商户' }
}

function localDateTime(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function randomDigits(length) {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (byte) => byte % 10).join('')
}

function makeIds(date) {
  const stamp = date.replace(/\D/g, '').slice(0, 12)
  return {
    transaction: `45${randomDigits(7)}${stamp}${randomDigits(9)}`,
    merchant: `61${randomDigits(5)}${stamp}${randomDigits(12)}`,
    order: `${stamp.slice(0, 8)}${randomDigits(19)}`
  }
}

function formatDate(date, platform) {
  const value = new Date(date)
  if (Number.isNaN(value.getTime())) return '—'
  const pad = (n) => String(n).padStart(2, '0')
  const yyyy = value.getFullYear()
  const mm = pad(value.getMonth() + 1)
  const dd = pad(value.getDate())
  const time = `${pad(value.getHours())}:${pad(value.getMinutes())}:00`
  return platform === 'wechat' ? `${yyyy}年${value.getMonth() + 1}月${value.getDate()}日 ${time}` : `${yyyy}-${mm}-${dd} ${time}`
}

function Money({ amount }) {
  return <span className="money">-{Number(amount).toFixed(2)}</span>
}

function MerchantLogo({ image, name, className = '' }) {
  return image ? <img className={`merchant-logo ${className}`} src={image} alt="" /> : <span className={`merchant-logo merchant-fallback ${className}`}>{name.slice(0, 1) || '商'}</span>
}

function DetailRow({ label, children }) {
  return <div className="detail-row"><span className="detail-label">{label}</span><div className="detail-value">{children}</div></div>
}

function WechatDetail({ record, onBack }) {
  return <main className="detail-shell wechat-detail">
    <div className="detail-nav wechat-nav"><button className="icon-button" onClick={onBack} aria-label="返回生成页"><X size={28} strokeWidth={1.8} /></button><span className="simulation-tag">模拟数据</span></div>
    <section className="wechat-summary">
      <MerchantLogo image={record.image} name={record.name} />
      <div className="wechat-merchant">{record.name}</div>
      <Money amount={record.amount} />
    </section>
    <div className="wechat-data">
      <DetailRow label="当前状态">支付成功</DetailRow>
      <DetailRow label="支付时间">{formatDate(record.time, 'wechat')}</DetailRow>
      <DetailRow label="商品">{record.name === '京东' ? '京东-订单编号' : '商户单号'}{record.ids.order}</DetailRow>
      <DetailRow label="收单机构">{record.receiver}</DetailRow>
      <DetailRow label="支付方式">零钱通</DetailRow>
      <DetailRow label="交易单号">{record.ids.transaction}</DetailRow>
      <DetailRow label="商户单号">{record.ids.merchant}</DetailRow>
    </div>
    <div className="wechat-section-gap" />
    <div className="wechat-strip"><span>商家小程序</span><span className="strip-right">{record.name}<ChevronRight size={21} /></span></div>
    <div className="wechat-section-gap" />
    <section className="wechat-extra"><h2>账单服务</h2><div className="extra-grid"><span><ServiceIcon set="wechat" name="help" />对订单有疑惑</span><span><ServiceIcon set="wechat" name="groupCollect" />发起群收款</span><span><ServiceIcon set="wechat" name="merchantOrders" />在此商户的交易</span><span><ServiceIcon set="wechat" name="voucher" />申请电子凭证</span></div></section>
    <div className="wechat-section-gap" />
    <section className="wechat-extra merchant-service"><h2>联系商家</h2><div className="extra-grid"><span><ServiceIcon set="wechat" name="phone" />商家电话</span><span><ServiceIcon set="wechat" name="officialAccount" />公众号</span></div></section>
  </main>
}

function AlipayDetail({ record, onBack }) {
  return <main className="detail-shell alipay-detail">
    <div className="detail-nav alipay-nav"><button className="back-title" onClick={onBack} aria-label="账单详情，返回生成页"><ChevronLeft size={28} strokeWidth={1.8} /><span>账单详情</span></button><span className="simulation-tag">模拟数据</span></div>
    <section className="alipay-card alipay-main-card">
      <div className="alipay-summary"><MerchantLogo image={record.image} name={record.name} /><div className="alipay-merchant">{record.name}</div><Money amount={record.amount} /><span className="success-text">交易成功</span></div>
      <div className="alipay-data">
        <DetailRow label="支付时间">{formatDate(record.time, 'alipay')}</DetailRow>
        <DetailRow label="付款方式">花呗 <ChevronRight size={17} className="light-chevron" /></DetailRow>
        <DetailRow label="商品说明">商户单号{record.ids.merchant}</DetailRow>
        <DetailRow label="订单号">{record.ids.order}</DetailRow>
        <DetailRow label="商家订单号">{record.ids.merchant}</DetailRow>
      </div>
    </section>
    <section className="alipay-card alipay-management">
      <h2 className="management-heading">账单管理 <span aria-hidden="true">›</span></h2>
      <div className="management-row"><span>账单分类</span><span className="muted-option">日用百货 <ChevronRight size={17} /></span></div>
      <div className="management-row"><span>标签</span><span className="muted-option">请选择 <ChevronRight size={17} /></span></div>
      <div className="management-row"><span>计入收支</span><span className="toggle-on" aria-label="已计入收支" /></div>
      <div className="management-row"><span>备注</span><span className="muted-option">添加 <ChevronRight size={17} /></span></div>
      <div className="alipay-actions"><span><ServiceIcon set="alipay" name="contactMerchant" />联系商家</span><span><ServiceIcon set="alipay" name="recordsSearch" />查看往来记录</span><span><ServiceIcon set="alipay" name="statementProof" />往来流水证明</span><span><ServiceIcon set="alipay" name="receipt" />申请电子回单</span><span><ServiceIcon set="alipay" name="help" />对此订单有疑问</span></div>
    </section>
  </main>
}

export default function App() {
  const [platform, setPlatform] = useState('wechat')
  const [merchant, setMerchant] = useState('jd')
  const [customName, setCustomName] = useState('')
  const [customImage, setCustomImage] = useState('')
  const [amount, setAmount] = useState('188.10')
  const [time, setTime] = useState(() => localDateTime())
  const [record, setRecord] = useState(null)
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  useEffect(() => {
    const onPopState = () => setRecord(null)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const selected = merchant === 'custom'
    ? { name: customName.trim() || '自定义商户', image: customImage, receiver: customName.trim() || '自定义商户' }
    : presets[merchant]

  function handleImage(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('请选择图片文件'); return }
    if (file.size > 5 * 1024 * 1024) { setError('图片请小于 5 MB'); return }
    const reader = new FileReader()
    reader.onload = () => { setCustomImage(String(reader.result)); setMerchant('custom'); setError('') }
    reader.readAsDataURL(file)
  }

  function generate() {
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0 || value > 99999999.99) { setError('请输入大于 0 且不超过 99,999,999.99 的金额'); return }
    if (!time || Number.isNaN(new Date(time).getTime())) { setError('请选择有效的支付时间'); return }
    if (merchant === 'custom' && !customName.trim()) { setError('请输入商户名称'); return }
    setError('')
    setRecord({ platform, name: selected.name, image: selected.image, receiver: selected.receiver, amount: value, time, ids: makeIds(time) })
    history.pushState({ page: 'detail' }, '', '#detail')
    window.scrollTo(0, 0)
  }

  function back() {
    if (history.state?.page === 'detail') history.back()
    else setRecord(null)
  }

  if (record) return record.platform === 'wechat' ? <WechatDetail record={record} onBack={back} /> : <AlipayDetail record={record} onBack={back} />

  return <main className="app-home">
    <div className="home-shell">
      <header className="home-header"><div className="brand-mark"><img src="./icons/icon-192.png" alt="" /></div><div className="brand-text"><strong>支付记录</strong><small>RECORD STUDIO</small></div><span className="header-badge">PWA</span></header>
      <div className="home-grid">
        <div className="intro-column">
          <div className="eyebrow"><span className="eyebrow-line" /> 简洁、快速的模拟账单工具</div>
          <h1>让每一笔记录<br /><em>清晰呈现。</em></h1>
          <p className="intro-copy">设置金额、时间和商户，生成贴近手机账单样式的展示页面。</p>
          <div className="intro-note"><ShieldCheck size={18} /><span>仅供界面演示，生成页面均标注“模拟数据”</span></div>
          <div className="preview-card" aria-hidden="true"><div className="preview-top"><span className="preview-dot" />记录预览 <span>01 / 02</span></div><div className="preview-main"><MerchantLogo image={selected.image} name={selected.name} /><div><small>{selected.name}</small><strong>¥ {Number(amount || 0).toFixed(2)}</strong></div><span className="preview-check"><Check size={17} /></span></div><div className="preview-bottom"><span>支付成功</span><span>模拟数据 · 仅供展示</span></div></div>
        </div>
        <section className="form-card" aria-label="生成设置">
          <div className="form-heading"><div><span className="section-kicker">CREATE A RECORD</span><h2>生成一笔支付记录</h2></div><Sparkles size={22} /></div>
          <div className="field-group"><label className="field-label">账单样式 <span>01</span></label><div className="platform-grid"><button className={`platform-option ${platform === 'wechat' ? 'active wechat-active' : ''}`} onClick={() => setPlatform('wechat')}><span className="platform-glyph wechat-glyph">微</span><span><strong>微信支付</strong><small>简洁白底样式</small></span>{platform === 'wechat' && <Check size={17} className="option-check" />}</button><button className={`platform-option ${platform === 'alipay' ? 'active alipay-active' : ''}`} onClick={() => setPlatform('alipay')}><span className="platform-glyph alipay-glyph">支</span><span><strong>支付宝</strong><small>卡片账单样式</small></span>{platform === 'alipay' && <Check size={17} className="option-check" />}</button></div></div>
          <div className="field-group"><label className="field-label">商户信息 <span>02</span></label><div className="merchant-options"><button className={merchant === 'jd' ? 'merchant-option selected' : 'merchant-option'} onClick={() => { setMerchant('jd'); setError('') }}><MerchantLogo image={presets.jd.image} name="京东" /><span>京东</span>{merchant === 'jd' && <Check size={15} />}</button><button className={merchant === 'pdd' ? 'merchant-option selected' : 'merchant-option'} onClick={() => { setMerchant('pdd'); setError('') }}><MerchantLogo image={presets.pdd.image} name="拼多多" /><span>拼多多</span>{merchant === 'pdd' && <Check size={15} />}</button><button className={merchant === 'custom' ? 'merchant-option selected' : 'merchant-option'} onClick={() => setMerchant('custom')}><span className="custom-logo"><ImagePlus size={19} /></span><span>自定义</span>{merchant === 'custom' && <Check size={15} />}</button></div>
            {merchant === 'custom' && <div className="custom-fields"><label className="input-label" htmlFor="merchant-name">商户名称</label><input id="merchant-name" type="text" maxLength="40" placeholder="输入商户名称" value={customName} onChange={(event) => setCustomName(event.target.value)} /><label className="input-label">商户图片</label><button className="upload-button" onClick={() => fileRef.current?.click()}><ImagePlus size={17} />{customImage ? '更换图片' : '上传图片'}<span>支持 JPG、PNG 等格式</span></button><input ref={fileRef} type="file" accept="image/*" hidden onChange={handleImage} />{customImage && <div className="uploaded-preview"><MerchantLogo image={customImage} name={customName || '商'} /><span>图片已添加</span><button onClick={() => setCustomImage('')} aria-label="移除图片"><X size={15} /></button></div>}</div>}
          </div>
          <div className="field-group"><label className="field-label">支付信息 <span>03</span></label><div className="form-two-cols"><div><label className="input-label" htmlFor="amount">支付金额</label><div className="amount-input"><span>¥</span><input id="amount" type="number" min="0.01" max="99999999.99" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" /></div></div><div><label className="input-label" htmlFor="payment-time">支付时间</label><div className="date-wrap"><input id="payment-time" type="datetime-local" value={time} onChange={(event) => setTime(event.target.value)} /></div></div></div><button className="reset-time" onClick={() => setTime(localDateTime())}><RotateCcw size={13} />设为当前时间</button></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="generate-button" onClick={generate}>生成账单详情 <ArrowRight size={19} /></button>
          <p className="form-footnote">交易单号、商户单号和订单编号将在每次生成时随机创建。</p>
        </section>
      </div>
      <footer className="home-footer"><span>PAY RECORD STUDIO</span><span>模拟数据 · 仅供展示</span></footer>
    </div>
  </main>
}
