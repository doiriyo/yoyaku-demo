import React, { useState, useMemo } from 'react';

// ====== データ ======
const RESERVATIONS = [
  { id: 'R-001', name: '山田 太郎', count: 4, companions: 0, source: '自社', status: '確定', date: '2026-04-14', slot: '10:30', table: 'A', seats: [1,2,3,4], wishes: ['10:30'] },
  { id: 'R-002', name: '佐藤 花子', count: 3, companions: 0, source: 'じゃらん', status: '確定', date: '2026-04-14', slot: '10:30', table: 'B', seats: [1,2,3], wishes: ['10:30'] },
  { id: 'R-003', name: '田中 健', count: 2, companions: 0, source: '電話', status: '確定', date: '2026-04-14', slot: '11:00', table: 'A', seats: [1,2], wishes: ['11:00'] },
  { id: 'R-004', name: '鈴木 一郎', count: 6, companions: 0, source: '自社', status: '確定', date: '2026-04-14', slot: '13:00', table: 'B', seats: [1,2,3,4,5,6], wishes: ['13:00'] },
  { id: 'R-005', name: '高橋 美咲', count: 2, companions: 1, source: '自社', status: '確定', date: '2026-04-14', slot: '13:00', table: 'A', seats: [1,2], wishes: ['13:00'] },
  { id: 'R-006', name: '伊藤 大輔', count: 4, companions: 0, source: 'じゃらん', status: '確定', date: '2026-04-14', slot: '16:00', table: 'B', seats: [1,2,3,4], wishes: ['16:00'] },
  { id: 'R-007', name: '中村 さくら', count: 2, companions: 0, source: '自社', status: '仮予約', date: '2026-04-14', slot: '11:00', wishes: ['11:00','13:30'], email: 'nakamura@example.com', phone: '090-1234-5678', note: '初めての参加です。よろしくお願いします。', receivedAt: '4/13 18:42' },
  { id: 'R-008', name: '小林 拓也', count: 3, companions: 0, source: 'じゃらん', status: '仮予約', date: '2026-04-14', slot: '13:30', wishes: ['13:30','13:00'], email: '—', phone: '—', note: '', receivedAt: '4/14 08:15', externalId: 'JLN-2026-1023' },
  { id: 'R-009', name: '渡辺 彩', count: 5, companions: 0, source: '自社', status: '仮予約', date: '2026-04-14', slot: '14:30', wishes: ['14:30','15:00','15:30'], email: 'watanabe@example.com', phone: '080-9876-5432', note: '友人の誕生日です', receivedAt: '4/14 09:30', conflict: true },
];

const SLOTS = ['10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30'];
const SOURCE_COLORS = {
  '自社':     { bg: '#E1F5EE', border: '#1D9E75', text: '#085041', stripe: 'rgba(29,158,117,0.18)' },
  'じゃらん': { bg: '#FAEEDA', border: '#BA7517', text: '#633806', stripe: 'rgba(186,117,23,0.18)' },
  '電話':     { bg: '#EEEDFE', border: '#7F77DD', text: '#3C3489', stripe: 'rgba(127,119,221,0.18)' },
  '現地':     { bg: '#F1EFE8', border: '#888780', text: '#2C2C2A', stripe: 'rgba(136,135,128,0.18)' },
};

// ====== 共通スタイル ======
const phoneFrame = { width: 380, margin: '0 auto', background: '#1a1a1a', borderRadius: 36, padding: 12 };
const phoneScreen = { background: 'white', borderRadius: 26, padding: '14px 14px 80px', minHeight: 600, position: 'relative' };
const headerStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 };
const btn = { padding: '12px 16px', fontSize: 14, fontWeight: 500, border: 'none', borderRadius: 10, cursor: 'pointer' };
const primaryBtn = { ...btn, background: '#185FA5', color: 'white', width: '100%' };

// ====== 1. 予約者フォーム画面 ======
function CustomerForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('2026-04-14');
  const [count, setCount] = useState(2);
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companions, setCompanions] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const toggleWish = (slot) => {
    if (wishes.includes(slot)) setWishes(wishes.filter(s => s !== slot));
    else if (wishes.length < 3) setWishes([...wishes, slot]);
  };

  const isFull = (slot) => ['12:00','12:30'].includes(slot);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => onSubmit && onSubmit(), 100);
  };

  if (submitted) {
    return (
      <div style={phoneFrame}>
        <div style={phoneScreen}>
          <p style={{ fontSize: 11, color: '#888', margin: '0 0 4px' }}>STEP 4 / 4</p>
          <p style={{ fontSize: 18, fontWeight: 500, margin: '0 0 16px' }}>仮予約を受け付けました</p>
          <p style={{ fontSize: 14, lineHeight: 1.7, margin: '0 0 16px' }}>ご入力いただいたメールアドレスへ仮予約受付メールをお送りしました。</p>
          <div style={{ background: '#F5F5F5', padding: 12, borderRadius: 10, marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: '#666', margin: '0 0 4px' }}>予約番号</p>
            <p style={{ fontSize: 16, fontWeight: 500, fontFamily: 'monospace', margin: 0 }}>R-2026-04-{Math.floor(Math.random()*900+100)}</p>
          </div>
          <div style={{ border: '0.5px solid #ddd', borderRadius: 10, padding: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 500, margin: '0 0 8px' }}>今後の流れ</p>
            <ol style={{ fontSize: 12, lineHeight: 1.8, margin: 0, paddingLeft: 18, color: '#666' }}>
              <li>スタッフが希望枠を確認</li>
              <li>確定メールを送信（最大1営業日）</li>
              <li>当日、確定時刻にご来店ください</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={phoneFrame}>
      <div style={phoneScreen}>
        <p style={{ fontSize: 11, color: '#888', margin: '0 0 4px' }}>STEP {step} / 4</p>
        <p style={{ fontSize: 17, fontWeight: 500, margin: '0 0 16px' }}>
          {step === 1 ? 'ジオラマ制作体験のご予約' : step === 2 ? '時間枠と人数' : 'お客様情報'}
        </p>

        {step === 1 && (
          <>
            <p style={{ fontSize: 13, lineHeight: 1.6, margin: '0 0 16px', color: '#666' }}>所要時間 約1時間／鉢コース・瓶コースを現地でお選びいただけます。</p>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 6 }}>体験希望日</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} min="2026-04-14"
              style={{ width: '100%', padding: 10, fontSize: 14, border: '0.5px solid #ddd', borderRadius: 8, marginBottom: 16 }} />
            <p style={{ fontSize: 11, color: '#999', margin: '0 0 16px' }}>※ ご予約は前日までとなります</p>
            <button style={primaryBtn} onClick={() => setStep(2)}>空き状況を見る</button>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ background: '#F5F5F5', padding: 10, borderRadius: 8, marginBottom: 12 }}>
              <p style={{ fontSize: 13, color: '#666', margin: 0 }}>{date.replace(/-/g,'/')}</p>
            </div>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 6 }}>人数</label>
            <select value={count} onChange={e => setCount(+e.target.value)}
              style={{ width: '100%', padding: 10, fontSize: 14, border: '0.5px solid #ddd', borderRadius: 8, marginBottom: 16 }}>
              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}名</option>)}
            </select>
            <p style={{ fontSize: 12, color: '#666', margin: '0 0 8px' }}>時間枠を選択（最大3つまで）</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 16 }}>
              {SLOTS.map(slot => {
                const idx = wishes.indexOf(slot);
                const full = isFull(slot);
                return (
                  <button key={slot} disabled={full} onClick={() => toggleWish(slot)}
                    style={{
                      padding: '8px 4px', fontSize: 12, border: '0.5px solid #ddd', borderRadius: 8,
                      background: idx >= 0 ? '#D0E5FA' : full ? '#F5F5F5' : 'white',
                      color: full ? '#bbb' : idx >= 0 ? '#185FA5' : '#333',
                      cursor: full ? 'not-allowed' : 'pointer', fontWeight: idx >= 0 ? 500 : 400,
                    }}>
                    {slot}<br />
                    <span style={{ fontSize: 10 }}>{full ? '満席' : idx >= 0 ? `第${idx+1}希望` : '空席'}</span>
                  </button>
                );
              })}
            </div>
            <button style={{ ...primaryBtn, opacity: wishes.length === 0 ? 0.4 : 1 }}
              disabled={wishes.length === 0} onClick={() => setStep(3)}>次へ</button>
          </>
        )}

        {step === 3 && (
          <>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 6 }}>お名前 *</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="代表者氏名"
              style={{ width: '100%', padding: 10, fontSize: 14, border: '0.5px solid #ddd', borderRadius: 8, marginBottom: 12 }} />
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 6 }}>メールアドレス *</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="example@mail.com"
              style={{ width: '100%', padding: 10, fontSize: 14, border: '0.5px solid #ddd', borderRadius: 8, marginBottom: 12 }} />
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 6 }}>お付き添いの方の人数</label>
            <select value={companions} onChange={e => setCompanions(+e.target.value)}
              style={{ width: '100%', padding: 10, fontSize: 14, border: '0.5px solid #ddd', borderRadius: 8, marginBottom: 8 }}>
              {[0,1,2,3].map(n => <option key={n} value={n}>{n}名</option>)}
            </select>
            <p style={{ fontSize: 11, color: '#999', margin: '0 0 16px' }}>※ お付き添いのお席は補助席（丸椅子）のみとなります</p>
            <button style={{ ...primaryBtn, opacity: !name || !email ? 0.4 : 1 }}
              disabled={!name || !email} onClick={handleSubmit}>この内容で送信</button>
          </>
        )}
      </div>
    </div>
  );
}

// ====== 2. ダッシュボード（座席タイムライン） ======
function Dashboard({ onTapReservation, onTapPending }) {
  const todayReservations = RESERVATIONS.filter(r => r.date === '2026-04-14');
  const confirmed = todayReservations.filter(r => r.status === '確定');
  const pending = todayReservations.filter(r => r.status === '仮予約');
  const totalGuests = confirmed.reduce((sum, r) => sum + r.count + r.companions, 0);

  return (
    <div style={phoneFrame}>
      <div style={phoneScreen}>
        <div style={headerStyle}>
          <div>
            <p style={{ fontSize: 11, color: '#888', margin: 0 }}>DOTTO 予約管理</p>
            <p style={{ fontSize: 17, fontWeight: 500, margin: '4px 0 0' }}>本日 4/14（火）</p>
          </div>
          <span style={{ fontSize: 10, color: '#888' }}>12:15 ●LIVE</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 14 }}>
          <div style={{ background: '#F5F5F5', padding: '10px 8px', borderRadius: 10 }}>
            <p style={{ fontSize: 10, color: '#666', margin: 0 }}>本日 体験者</p>
            <p style={{ fontSize: 19, fontWeight: 500, margin: '2px 0 0' }}>{totalGuests} 名</p>
          </div>
          <div onClick={onTapPending}
            style={{ background: '#FFF4E6', padding: '10px 8px', borderRadius: 10, cursor: 'pointer' }}>
            <p style={{ fontSize: 10, color: '#BA7517', margin: 0 }}>確定待ち</p>
            <p style={{ fontSize: 19, fontWeight: 500, margin: '2px 0 0', color: '#BA7517' }}>{pending.length} 件</p>
          </div>
          <div style={{ background: '#F5F5F5', padding: '10px 8px', borderRadius: 10 }}>
            <p style={{ fontSize: 10, color: '#666', margin: 0 }}>今すぐ空き</p>
            <p style={{ fontSize: 19, fontWeight: 500, margin: '2px 0 0', color: '#1D9E75' }}>8 席</p>
          </div>
        </div>

        <p style={{ fontSize: 13, fontWeight: 500, margin: '0 0 8px' }}>座席タイムライン</p>

        <SeatTimeline reservations={todayReservations} onTap={onTapReservation} />

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12, fontSize: 9, color: '#666' }}>
          <Legend bg="#E1F5EE" border="#1D9E75" label="確定" />
          <Legend pattern label="仮予約" />
          <Legend dot color="#666" label="第2/3希望" />
          <Legend bg="#FCEBEB" border="#E24B4A" pattern label="満席" />
        </div>

        <div style={{ marginTop: 14, padding: '10px 12px', background: '#FFF4E6', borderRadius: 10 }}>
          <p style={{ fontSize: 11, color: '#BA7517', margin: 0, lineHeight: 1.6 }}>
            ⚠ 渡辺様（5名・14:30希望）は満席のため確定不可。第2/第3希望なら収容可能です。
          </p>
        </div>
      </div>
    </div>
  );
}

function Legend({ bg, border, dot, color, pattern, label }) {
  const style = dot
    ? { width: 6, height: 6, borderRadius: '50%', background: color, display: 'inline-block' }
    : { width: 10, height: 8, background: bg || 'white',
        borderLeft: `2px solid ${border || '#ccc'}`,
        backgroundImage: pattern ? 'repeating-linear-gradient(45deg, rgba(0,0,0,0.15) 0, rgba(0,0,0,0.15) 2px, transparent 2px, transparent 4px)' : 'none',
        display: 'inline-block' };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
      <span style={style}></span>{label}
    </span>
  );
}

// ====== タイムライン本体 ======
function SeatTimeline({ reservations, onTap }) {
  const cellH = 27, headerH = 40, rows = SLOTS.length;
  const totalH = headerH + rows * cellH;

  const slotIdx = (slot) => SLOTS.indexOf(slot);

  // 確定済み配置（テーブル+席番号で位置決定）
  const confirmed = reservations.filter(r => r.status === '確定');
  // 仮予約（第1希望の枠に表示、席は仮確保しない）
  const pending = reservations.filter(r => r.status === '仮予約');

  return (
    <div style={{ position: 'relative', width: '100%', height: totalH, fontSize: 10 }}>
      {/* テーブルヘッダ */}
      <div style={{ position: 'absolute', left: 32, top: 0, right: 0, height: 22 }}>
        <div style={{ position: 'absolute', left: 0, width: '49%', background: '#F5F5F5', height: '100%', textAlign: 'center', lineHeight: '22px', fontSize: 10, color: '#666', borderRadius: '4px 4px 0 0' }}>A · 4席</div>
        <div style={{ position: 'absolute', right: 0, width: '49%', background: '#F5F5F5', height: '100%', textAlign: 'center', lineHeight: '22px', fontSize: 10, color: '#666', borderRadius: '4px 4px 0 0' }}>B · 4＋予備2</div>
      </div>
      {/* 席番号 */}
      <div style={{ position: 'absolute', left: 32, top: 22, right: 0, height: 18, fontSize: 9, color: '#999', lineHeight: '18px' }}>
        <div style={{ position: 'absolute', left: 0, width: '49%', display: 'flex' }}>
          {[1,2,3,4].map(n => <div key={n} style={{ flex: 1, textAlign: 'center' }}>{n}</div>)}
        </div>
        <div style={{ position: 'absolute', right: 0, width: '49%', display: 'flex' }}>
          {[1,2,3,4].map(n => <div key={n} style={{ flex: 1, textAlign: 'center' }}>{n}</div>)}
          {[5,6].map(n => <div key={n} style={{ flex: 1, textAlign: 'center', color: '#bbb' }}>{n}*</div>)}
        </div>
      </div>
      {/* 時刻ラベル */}
      <div style={{ position: 'absolute', left: 0, top: headerH, width: 32 }}>
        {SLOTS.map(slot => (
          <div key={slot} style={{ height: cellH, fontSize: 10, color: '#666', textAlign: 'right', paddingRight: 4, lineHeight: `${cellH}px` }}>{slot}</div>
        ))}
      </div>
      {/* グリッド領域 */}
      <div style={{ position: 'absolute', left: 32, top: headerH, right: 0, height: rows * cellH, border: '0.5px solid #ddd', borderRadius: 4 }}>
        {/* グリッド線 */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: '49%', height: '100%',
          backgroundImage: 'linear-gradient(to right, #ddd 0.5px, transparent 0.5px), linear-gradient(to bottom, #ddd 0.5px, transparent 0.5px)',
          backgroundSize: '25% 27px' }}></div>
        <div style={{ position: 'absolute', left: '49%', top: 0, width: '2%', height: '100%', background: '#F5F5F5' }}></div>
        <div style={{ position: 'absolute', left: '51%', top: 0, right: 0, height: '100%',
          backgroundImage: 'linear-gradient(to right, #ddd 0.5px, transparent 0.5px), linear-gradient(to bottom, #ddd 0.5px, transparent 0.5px)',
          backgroundSize: '16.66% 27px' }}></div>
        <div style={{ position: 'absolute', right: 0, top: 0, width: '16.5%', height: '100%', background: 'rgba(0,0,0,0.04)' }}></div>

        {/* 確定済み予約ブロック */}
        {confirmed.map(r => {
          const c = SOURCE_COLORS[r.source];
          const top = slotIdx(r.slot) * cellH + 1;
          const tableLeft = r.table === 'A' ? 0 : 51;
          const tableWidth = r.table === 'A' ? 49 : 49;
          const seatsPerTable = r.table === 'A' ? 4 : 6;
          const seatWidth = tableWidth / seatsPerTable;
          const left = tableLeft + (r.seats[0] - 1) * seatWidth + 0.5;
          const width = r.seats.length * seatWidth - 1;
          return (
            <div key={r.id} onClick={() => onTap(r)}
              style={{
                position: 'absolute', left: `${left}%`, top, width: `${width}%`, height: 51,
                background: c.bg, borderLeft: `3px solid ${c.border}`, borderRadius: 4,
                padding: '4px 5px', boxSizing: 'border-box', fontSize: 10, color: c.text, lineHeight: 1.25,
                overflow: 'hidden', cursor: 'pointer'
              }}>
              <div style={{ fontWeight: 500, fontSize: 11 }}>{r.name.split(' ')[0]}</div>
              <div style={{ fontSize: 9, opacity: 0.85 }}>{r.count}名／{r.source}</div>
            </div>
          );
        })}

        {/* 仮予約ブロック（第1希望の枠の空きスペースに配置） */}
        {pending.map((r, idx) => {
          const c = SOURCE_COLORS[r.source];
          const top = slotIdx(r.wishes[0]) * cellH + 1;
          const isConflict = r.conflict;
          const borderColor = isConflict ? '#E24B4A' : c.border;
          const stripeColor = isConflict ? 'rgba(226,75,74,0.22)' : c.stripe;
          const textColor = isConflict ? '#791F1F' : c.text;
          // 仮予約の配置：簡略化のため左寄せで重ならないよう調整
          const positions = [
            { left: 24, width: 24 },  // 中村
            { left: 12, width: 36 },  // 小林
            { left: 51.5, width: 47.5 }, // 渡辺
          ];
          const pos = positions[idx] || { left: 1, width: 24 };
          return (
            <div key={r.id} onClick={() => onTap(r)}
              style={{
                position: 'absolute', left: `${pos.left}%`, top, width: `${pos.width}%`, height: 51,
                backgroundImage: `repeating-linear-gradient(45deg, ${stripeColor} 0, ${stripeColor} 4px, rgba(255,255,255,0.5) 4px, rgba(255,255,255,0.5) 8px)`,
                border: `1.5px dashed ${borderColor}`, borderLeft: `3px solid ${borderColor}`, borderRadius: 4,
                padding: '3px 4px', boxSizing: 'border-box', fontSize: 10, color: textColor, lineHeight: 1.2,
                overflow: 'hidden', cursor: 'pointer',
                animation: isConflict ? 'pulse 2.4s ease-in-out infinite' : 'none',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ fontSize: 9, padding: '0 4px', background: borderColor, color: 'white', borderRadius: 6 }}>仮</span>
                  <span style={{ fontWeight: 500 }}>{r.name.split(' ')[0]}</span>
                </div>
                {isConflict && <span style={{ fontSize: 9, fontWeight: 500 }}>⚠満</span>}
              </div>
              <div style={{ fontSize: 9 }}>{r.count}名／{r.source}{isConflict && ' →第2希望推奨'}</div>
            </div>
          );
        })}

        {/* 第2・第3希望ドット */}
        {pending.flatMap(r =>
          r.wishes.slice(1).map((slot, i) => {
            const top = slotIdx(slot) * cellH + 8;
            const c = SOURCE_COLORS[r.source];
            const dotColor = r.conflict ? '#E24B4A' : c.border;
            const left = r.id === 'R-008' ? 26 : (i === 0 ? 96 : 90);
            return (
              <div key={`${r.id}-${slot}`} title={`${r.name} 第${i+2}希望`}
                style={{ position: 'absolute', left: `${left}%`, top, width: 6, height: 6, borderRadius: '50%', background: dotColor }}></div>
            );
          })
        )}

        {/* 現在時刻線 */}
        <div style={{ position: 'absolute', left: -4, top: 96, right: -4, height: 0, borderTop: '2px solid #E24B4A', zIndex: 10, animation: 'pulse 2.4s ease-in-out infinite' }}>
          <span style={{ position: 'absolute', left: -28, top: -8, fontSize: 9, color: 'white', background: '#E24B4A', padding: '1px 5px', borderRadius: 3, fontWeight: 500 }}>12:15</span>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.55; } }`}</style>
    </div>
  );
}

// ====== 3. 確定待ちリスト画面 ======
function PendingList({ onTapReservation, onBack }) {
  const pending = RESERVATIONS.filter(r => r.status === '仮予約');
  return (
    <div style={phoneFrame}>
      <div style={phoneScreen}>
        <div style={headerStyle}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', padding: 6 }}>←</button>
          <p style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>確定待ちリスト</p>
          <span style={{ width: 32 }}></span>
        </div>

        <p style={{ fontSize: 12, color: '#666', margin: '0 0 12px' }}>{pending.length} 件のお客様がスタッフの確定を待っています</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pending.map(r => {
            const c = SOURCE_COLORS[r.source];
            const isConflict = r.conflict;
            return (
              <div key={r.id} onClick={() => onTapReservation(r)}
                style={{
                  border: `0.5px solid ${isConflict ? '#E24B4A' : '#ddd'}`, borderLeft: `3px solid ${c.border}`,
                  borderRadius: 10, padding: 12, cursor: 'pointer',
                  background: isConflict ? '#FCEBEB' : 'white',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>{r.name} 様</p>
                  {isConflict
                    ? <span style={{ fontSize: 10, padding: '2px 8px', background: '#E24B4A', color: 'white', borderRadius: 10 }}>⚠ 第1希望満席</span>
                    : <span style={{ fontSize: 10, padding: '2px 8px', background: '#FFF4E6', color: '#BA7517', borderRadius: 10 }}>確定待ち</span>
                  }
                </div>
                <p style={{ fontSize: 12, color: '#666', margin: '0 0 6px' }}>{r.count}名{r.companions ? `＋付添${r.companions}` : ''} ／ 受信 {r.receivedAt}</p>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 6 }}>
                  {r.wishes.map((w, i) => (
                    <span key={w} style={{
                      fontSize: 10, padding: '2px 8px', borderRadius: 8,
                      background: i === 0 ? c.bg : 'white',
                      border: `0.5px solid ${i === 0 ? c.border : '#ddd'}`,
                      color: i === 0 ? c.text : '#666',
                    }}>第{i+1}希望 {w}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 10, padding: '2px 6px', background: c.bg, color: c.text, borderRadius: 6 }}>{r.source}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#999' }}>{r.id}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ====== 4. 予約詳細画面 ======
function ReservationDetail({ reservation, onBack, onConfirm }) {
  const [selectedSlot, setSelectedSlot] = useState(reservation.status === '仮予約' ? reservation.wishes[0] : null);
  const c = SOURCE_COLORS[reservation.source];

  const slotAvailability = (slot) => {
    if (reservation.id === 'R-009' && slot === '14:30') return { ok: false, msg: '満席' };
    return { ok: true, msg: 'OK' };
  };

  return (
    <div style={phoneFrame}>
      <div style={phoneScreen}>
        <div style={headerStyle}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', padding: 6 }}>←</button>
          <p style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>予約詳細</p>
          <span style={{ width: 32 }}></span>
        </div>

        <div style={{ background: '#F5F5F5', padding: 12, borderRadius: 10, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#666', margin: 0 }}>{reservation.id}</p>
            <span style={{
              fontSize: 10, padding: '2px 8px', borderRadius: 10,
              background: reservation.status === '仮予約' ? '#FFF4E6' : '#E1F5EE',
              color: reservation.status === '仮予約' ? '#BA7517' : '#085041',
            }}>{reservation.status}</span>
          </div>
          <p style={{ fontSize: 17, fontWeight: 500, margin: 0 }}>{reservation.name} 様</p>
        </div>

        <div style={{ border: '0.5px solid #ddd', borderRadius: 10, overflow: 'hidden', marginBottom: 14 }}>
          <Row label="流入元" value={<span style={{ fontSize: 11, padding: '2px 8px', background: c.bg, color: c.text, borderRadius: 6 }}>{reservation.source}</span>} />
          <Row label="体験日" value="4/14（火）" />
          <Row label="人数" value={`${reservation.count}名${reservation.companions ? ` ＋ 付添${reservation.companions}名` : ''}`} />
          {reservation.email && <Row label="メール" value={reservation.email} />}
          {reservation.phone && <Row label="電話" value={reservation.phone} />}
          {reservation.externalId && <Row label="じゃらん予約番号" value={<span style={{ fontFamily: 'monospace', fontSize: 11 }}>{reservation.externalId}</span>} />}
          {reservation.note && <Row label="備考" value={reservation.note} />}
          {reservation.status === '確定' && reservation.table && (
            <Row label="席" value={`テーブル${reservation.table} (${reservation.seats.join(',')}番)`} />
          )}
        </div>

        {reservation.status === '仮予約' && (
          <>
            <p style={{ fontSize: 13, fontWeight: 500, margin: '0 0 8px' }}>希望枠から確定</p>
            {reservation.wishes.map((slot, i) => {
              const av = slotAvailability(slot);
              const isSelected = selectedSlot === slot;
              return (
                <label key={slot} style={{
                  display: 'block', padding: 12, borderRadius: 10, marginBottom: 8, cursor: av.ok ? 'pointer' : 'not-allowed',
                  border: `0.5px solid ${isSelected ? '#185FA5' : '#ddd'}`,
                  background: isSelected ? '#E6F1FB' : av.ok ? 'white' : '#FCEBEB',
                  opacity: av.ok ? 1 : 0.7,
                }}>
                  <input type="radio" name="slot" disabled={!av.ok} checked={isSelected}
                    onChange={() => setSelectedSlot(slot)} style={{ marginRight: 8 }} />
                  <span style={{ fontSize: 13, fontWeight: isSelected ? 500 : 400 }}>第{i+1}希望 {slot}</span>
                  <span style={{ fontSize: 11, color: av.ok ? '#1D9E75' : '#E24B4A', marginLeft: 8 }}>{av.msg}</span>
                </label>
              );
            })}

            <button style={{ ...primaryBtn, marginTop: 8, marginBottom: 12,
              opacity: !selectedSlot || !slotAvailability(selectedSlot).ok ? 0.4 : 1 }}
              disabled={!selectedSlot || !slotAvailability(selectedSlot).ok}
              onClick={() => { onConfirm && onConfirm(reservation, selectedSlot); }}>
              この枠で確定（メール送信）
            </button>

            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ ...btn, flex: 1, background: 'white', border: '0.5px solid #ddd' }}>編集</button>
              <button style={{ ...btn, flex: 1, background: 'white', border: '0.5px solid #ddd', color: '#E24B4A' }}>キャンセル</button>
            </div>
          </>
        )}

        {reservation.status === '確定' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ ...btn, flex: 1, background: 'white', border: '0.5px solid #ddd' }}>編集</button>
            <button style={{ ...btn, flex: 1, background: 'white', border: '0.5px solid #ddd', color: '#E24B4A' }}>キャンセル</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', padding: '10px 12px', borderTop: '0.5px solid #eee', fontSize: 12 }}>
      <span style={{ color: '#666', width: '35%' }}>{label}</span>
      <span style={{ flex: 1 }}>{value}</span>
    </div>
  );
}

// ====== メインアプリ（画面切替） ======
export default function App() {
  const [screen, setScreen] = useState('menu');
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [previousScreen, setPreviousScreen] = useState('dashboard');
  const [confirmMessage, setConfirmMessage] = useState(null);

  const tapReservation = (r, from = 'dashboard') => {
    setSelectedReservation(r);
    setPreviousScreen(from);
    setScreen('detail');
  };

  const handleConfirm = (r, slot) => {
    setConfirmMessage(`${r.name}様の予約を ${slot} で確定しました（メール送信完了）`);
    setTimeout(() => setConfirmMessage(null), 3000);
    setScreen(previousScreen);
  };

  return (
    <div style={{ background: '#FAFAF7', minHeight: '100vh', padding: '20px 0', fontFamily: '"Hiragino Sans", "Yu Gothic", sans-serif' }}>

      {/* 画面切替ナビ */}
      <div style={{ maxWidth: 380, margin: '0 auto 20px', display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        <NavBtn active={screen === 'menu'} onClick={() => setScreen('menu')}>メニュー</NavBtn>
        <NavBtn active={screen === 'customer'} onClick={() => setScreen('customer')}>① 予約フォーム</NavBtn>
        <NavBtn active={screen === 'dashboard'} onClick={() => setScreen('dashboard')}>② ダッシュボード</NavBtn>
        <NavBtn active={screen === 'pending'} onClick={() => setScreen('pending')}>③ 確定待ち</NavBtn>
      </div>

      {/* 確定通知 */}
      {confirmMessage && (
        <div style={{ maxWidth: 380, margin: '0 auto 12px', padding: '10px 14px', background: '#E1F5EE', color: '#085041', borderRadius: 10, fontSize: 13, textAlign: 'center' }}>
          ✓ {confirmMessage}
        </div>
      )}

      {/* 画面表示 */}
      {screen === 'menu' && (
        <div style={{ maxWidth: 380, margin: '0 auto', padding: 20, background: 'white', borderRadius: 16, border: '0.5px solid #ddd' }}>
          <h2 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>DOTTO 予約システム デモ</h2>
          <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7, margin: '0 0 16px' }}>
            5つの画面が連動します。実際にタップ・操作してお試しください。
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <MenuBtn onClick={() => setScreen('customer')} title="① お客様の予約フォーム" desc="お客様視点で予約を体験" />
            <MenuBtn onClick={() => setScreen('dashboard')} title="② スタッフのダッシュボード" desc="座席タイムラインで状況把握" />
            <MenuBtn onClick={() => setScreen('pending')} title="③ 確定待ちリスト" desc="未確定予約の対応リスト" />
          </div>
          <div style={{ marginTop: 16, padding: 12, background: '#F5F5F5', borderRadius: 8, fontSize: 11, color: '#666', lineHeight: 1.6 }}>
            ヒント：ダッシュボードの「確定待ち 3 件」をタップすると確定待ちリストへ。タイムラインや一覧の予約をタップすると詳細画面が開きます。
          </div>
        </div>
      )}

      {screen === 'customer' && <CustomerForm onSubmit={() => setTimeout(() => setScreen('dashboard'), 2000)} />}

      {screen === 'dashboard' && (
        <Dashboard
          onTapReservation={(r) => tapReservation(r, 'dashboard')}
          onTapPending={() => setScreen('pending')}
        />
      )}

      {screen === 'pending' && (
        <PendingList
          onTapReservation={(r) => tapReservation(r, 'pending')}
          onBack={() => setScreen('dashboard')}
        />
      )}

      {screen === 'detail' && selectedReservation && (
        <ReservationDetail
          reservation={selectedReservation}
          onBack={() => setScreen(previousScreen)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}

function NavBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding: '6px 12px', fontSize: 12, border: '0.5px solid #ddd', borderRadius: 16,
      background: active ? '#185FA5' : 'white', color: active ? 'white' : '#333',
      cursor: 'pointer', fontWeight: active ? 500 : 400,
    }}>{children}</button>
  );
}

function MenuBtn({ onClick, title, desc }) {
  return (
    <button onClick={onClick} style={{
      padding: 14, border: '0.5px solid #ddd', borderRadius: 10, background: 'white',
      cursor: 'pointer', textAlign: 'left',
    }}>
      <p style={{ fontSize: 14, fontWeight: 500, margin: '0 0 4px' }}>{title}</p>
      <p style={{ fontSize: 12, color: '#666', margin: 0 }}>{desc}</p>
    </button>
  );
}
