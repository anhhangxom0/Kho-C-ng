const $ = id => document.getElementById(id);
const tien = n => (Math.round(n) + 0).toLocaleString('vi-VN') + ' đ';
const tao = (the, thuocTinh) => Object.assign(document.createElement(the), thuocTinh);
const dangMo = new Set();

function veDong(tbody, cacO) {
  const tr = document.createElement('tr');
  for (const giaTri of cacO) {
    const td = document.createElement('td');
    td.append(giaTri);
    tr.append(td);
  }
  tbody.append(tr);
  return tr;
}
function batTat(khoa) {
  dangMo.has(khoa) ? dangMo.delete(khoa) : dangMo.add(khoa);
  veTatCa();
}
function thucHien(viec) {
  try {
    viec();
    veTatCa();
    return true;
  } catch (loi) {
    alert(loi.message);
    return false;
  }
}
function khiGui(idForm, xuLy) {
  $(idForm).addEventListener('submit', e => {
    e.preventDefault();
    if (thucHien(xuLy)) {
      e.target.reset();
      veTatCa();
    }
  });
}
function napLuaChon(idSelect, ds, nhan) {
  const o = $(idSelect);
  o.textContent = '';
  for (const x of ds) o.add(new Option(nhan(x), x.id));
}
function gopBang(bang, layNhom, tienTo, moHet) {
  const nhom = new Map();
  for (const tr of [...bang.rows]) {
    const ten = layNhom(tr);
    if (!nhom.has(ten)) nhom.set(ten, []);
    nhom.get(ten).push(tr);
  }
  bang.textContent = '';
  for (const [ten, cacDong] of nhom) {
    const khoa = tienTo + ten;
    const mo = moHet || dangMo.has(khoa);
    const dau = bang.insertRow();
    const o = dau.insertCell();
    o.colSpan = cacDong[0].cells.length;
    o.textContent = (mo ? '▾ ' : '▸ ') + ten + ' (' + cacDong.length + ')';
    dau.style.cssText = 'cursor:pointer; font-weight:bold';
    dau.onclick = () => batTat(khoa);
    for (const tr of cacDong) {
      tr.hidden = !mo;
      bang.append(tr);
    }
  }
}
const oTim = tao('input', { placeholder: 'Tìm sản phẩm...' });
$('ds').closest('table').before(oTim);
oTim.oninput = () => veSanPham();

function veSanPham() {
  const tu = oTim.value.trim().toLowerCase();
  $('ds').textContent = '';
  for (const sp of db.sanPham) {
    if (!sp.ten.toLowerCase().includes(tu)) continue;
    const nut = tao('button', { textContent: 'Xóa' });
    nut.onclick = () => {
      if (!confirm('Xóa ' + sp.ten + ' cùng toàn bộ lô và lịch sử? Không khôi phục được.')) return;
      thucHien(() => xoaSanPham(sp.id));
    };
    veDong($('ds'), [sp.ten, sp.donVi, nut]);
  }
  gopBang($('ds'), tr => 'Đơn vị: ' + tr.cells[1].textContent, 'sp:', tu !== '');
}

khiGui('form-sp', () => themSanPham($('ten').value, $('don-vi').value));
db.ncc = db.ncc || [];
const MUA_NGOAI = '__ngoai';
const oNgay = tao('input', { type: 'date', required: true, defaultValue: homNay(), max: homNay() });
const oNguon = tao('select', {});
const oNoiMua = tao('input', { placeholder: 'Nơi mua', hidden: true });
const oLyDo = tao('input', { placeholder: 'Lý do mua ngoài', hidden: true });
const nhanNgay = tao('label', { textContent: 'Ngày nhập ' });
nhanNgay.append(oNgay);
$('form-nhap').prepend(nhanNgay, oNguon, oNoiMua, oLyDo);

const oTenNCC = tao('input', { placeholder: 'Tên nhà cung cấp mới' });
const nutThemNCC = tao('button', { textContent: 'Thêm NCC' });
const nutXoaNCC = tao('button', { textContent: 'Xóa NCC đang chọn' });
const khungNCC = tao('p', {});
khungNCC.append(oTenNCC, ' ', nutThemNCC, ' ', nutXoaNCC);
$('form-nhap').before(khungNCC);

function hienOMuaNgoai() {
  oNoiMua.hidden = oLyDo.hidden = oNguon.value !== MUA_NGOAI;
}
oNguon.onchange = hienOMuaNgoai;

nutThemNCC.onclick = () => {
  const ten = oTenNCC.value.trim();
  if (!ten) return alert('Chưa nhập tên nhà cung cấp.');
  if (db.ncc.some(n => n.toLowerCase() === ten.toLowerCase())) return alert('Nhà cung cấp đã có.');
  db.ncc.push(ten);
  luu();
  oTenNCC.value = '';
  veTatCa();
  oNguon.value = ten;
  hienOMuaNgoai();
};

nutXoaNCC.onclick = () => {
  if (!db.ncc.includes(oNguon.value)) return alert('Chọn một nhà cung cấp để xóa.');
  if (!confirm('Xóa ' + oNguon.value + '? Các lần nhập cũ vẫn giữ tên.')) return;
  db.ncc = db.ncc.filter(n => n !== oNguon.value);
  luu();
  veTatCa();
};

function veNguon() {
  const dangChon = oNguon.value;
  oNguon.textContent = '';
  for (const n of db.ncc) oNguon.add(new Option(n, n));
  oNguon.add(new Option('Mua ngoài (đột xuất)', MUA_NGOAI));
  if (db.ncc.includes(dangChon) || dangChon === MUA_NGOAI) oNguon.value = dangChon;
  hienOMuaNgoai();
}
khiGui('form-nhap', () => {
  const ngay = oNgay.value;
  const ngoai = oNguon.value === MUA_NGOAI;
  if (!ngay || ngay > homNay()) throw new Error('Ngày nhập không được sau hôm nay.');
  if (ngoai && (!oNoiMua.value.trim() || !oLyDo.value.trim()))
    throw new Error('Mua ngoài cần ghi nơi mua và lý do.');
  nhapHang($('n-sp').value, Number($('n-sl').value), Number($('n-gia').value), $('n-hsd').value);
  Object.assign(db.lo[db.lo.length - 1], {
    ngayNhap: ngay,
    nguon: ngoai ? 'Mua ngoài: ' + oNoiMua.value.trim() : oNguon.value,
    lyDo: ngoai ? oLyDo.value.trim() : ''
  });
  luu();
});

const khungNgay = $('khung-ngay');
const oXemNgay = $('xem-ngay');
oXemNgay.value = homNay();
oXemNgay.onchange = () => veTheoNgay();

function veTheoNgay() {
  const bang = khungNgay.querySelector('tbody');
  bang.textContent = '';
  let tong = 0;
  for (const lo of db.lo.filter(lo => lo.ngayNhap === oXemNgay.value)) {
    const thanhTien = lo.slNhap * lo.gia;
    tong += thanhTien;
    const nguon = (lo.nguon || 'Chưa ghi') + (lo.lyDo ? ' (' + lo.lyDo + ')' : '');
    veDong(bang, [tenSP(lo.spId), nguon, lo.slNhap, tien(lo.gia), tien(thanhTien)]);
  }
  khungNgay.querySelector('p').textContent = 'Tổng tiền nhập trong ngày: ' + tien(tong);
}
const MAU = { 'Hết hạn': 'do', 'Sắp hết hạn': 'vang', 'Còn hạn': 'xanh' };
function veTonKho() {
  const bang = $('ds-ton');
  bang.textContent = '';
  const nhom = new Map();
  for (const lo of loConHang()) {
    if (!nhom.has(lo.spId)) nhom.set(lo.spId, []);
    nhom.get(lo.spId).push(lo);
  }
  for (const [spId, cacLo] of nhom) {
    const khoa = 'ton:' + spId;
    const mo = dangMo.has(khoa);
    const tong = lamTron(cacLo.reduce((t, lo) => t + tonLo(lo), 0));
    const tt = cacLo.map(trangThai);
    const xauNhat = Object.keys(MAU).find(x => tt.includes(x));
    const dau = veDong(bang, [(mo ? '▾ ' : '▸ ') + tenSP(spId) + ' (' + cacLo.length + ' lô)',
                              'Gần nhất: ' + cacLo[0].hsd, tong, xauNhat]);
    dau.cells[3].className = MAU[xauNhat];
    dau.style.cssText = 'cursor:pointer; font-weight:bold';
    dau.onclick = () => batTat(khoa);
    if (mo) for (const lo of cacLo) {
      const tr = veDong(bang, ['\u00a0\u00a0\u00a0\u00a0Lô nhập ' + lo.ngayNhap, lo.hsd, tonLo(lo), trangThai(lo)]);
      tr.cells[3].className = MAU[trangThai(lo)];
    }
  }
}
khiGui('form-xuat', () => xuatDung($('x-sp').value, Number($('x-sl').value)));
khiGui('form-dc', () => dieuChinh($('d-lo').value, $('d-loai').value, Number($('d-sl').value)));

function veThongKe() {
  const t = thongKe();
  $('tk').textContent = 'Nhập: ' + tien(t.nhap) + ' | Dùng: ' + tien(t.xuat)
    + ' | Hủy: ' + tien(t.huy) + ' | Lệch kiểm kê: ' + tien(t.lech);
}
const bangLS = $('ds-ls');
const TEN_VIEC = { nhap: 'Nhập', xuat: 'Xuất', huy: 'Tiêu hủy', kiemke: 'Kiểm kê' };

function huyPhieu(id) {
  const vt = db.phieu.findIndex(p => p.id === id);
  if (vt < 0) throw new Error('Không tìm thấy phiếu.');
  const p = db.phieu[vt];
  if (db.phieu.slice(vt + 1).some(x => x.loId === p.loId && x.loai === 'kiemke'))
    throw new Error('Lô này đã kiểm kê sau phiếu đó, hãy hủy phiếu kiểm kê trước.');
  if (lamTron(tonLo(db.lo.find(lo => lo.id === p.loId)) - p.sl) < 0)
    throw new Error('Hủy phiếu này sẽ làm tồn bị âm.');
  db.phieu.splice(vt, 1);
  luu();
}

function huyLo(id) {
  if (db.phieu.some(p => p.loId === id))
    throw new Error('Lô đã có xuất, hủy hoặc kiểm kê. Hãy hủy các phiếu đó trước.');
  db.lo = db.lo.filter(lo => lo.id !== id);
  luu();
}

function veLichSu() {
  bangLS.textContent = '';
  const tatCa = [
    ...db.lo.map(lo => ({ id: lo.id, ngay: lo.ngayNhap, viec: 'nhap', lo, sl: lo.slNhap })),
    ...db.phieu.map(p => ({ id: p.id, ngay: p.ngay, viec: p.loai,
                            lo: db.lo.find(lo => lo.id === p.loId), sl: p.sl }))
  ].sort((a, b) => b.id.localeCompare(a.id));

  for (const x of tatCa.slice(0, 30)) {
    const nut = tao('button', { textContent: 'Hủy bản ghi' });
    nut.onclick = () => {
      if (!confirm('Hủy bản ghi này?')) return;
      thucHien(() => x.viec === 'nhap' ? huyLo(x.id) : huyPhieu(x.id));
    };
    veDong(bangLS, [x.ngay, TEN_VIEC[x.viec], tenSP(x.lo.spId) + ' (HSD ' + x.lo.hsd + ')', x.sl, nut]);
  }
  gopBang(bangLS, tr => tr.cells[2].textContent.split(' (HSD')[0], 'ls:', false);
}
function veTatCa() {
  veSanPham();
  napLuaChon('n-sp', db.sanPham, sp => sp.ten);
  napLuaChon('x-sp', db.sanPham, sp => sp.ten);
  napLuaChon('d-lo', loConHang(), lo => tenSP(lo.spId) + ', HSD ' + lo.hsd + ', còn ' + tonLo(lo));
  veNguon();
  veTheoNgay();
  veTonKho();
  veThongKe();
  veLichSu();
}
const cacMuc = [];
let mucHienTai = null;
for (const nut of [...document.body.childNodes]) {
  if (nut.nodeName === 'SCRIPT') continue;
  const laLichSu = nut.id === 'khung-ls';
  if (nut.nodeName === 'H2' || laLichSu) {
    mucHienTai = tao('section', {});
    mucHienTai.ten = laLichSu ? 'Lịch sử' : nut.textContent;
    cacMuc.push(mucHienTai);
  }
  if (mucHienTai) mucHienTai.append(nut);
}

const thanhTab = tao('nav', {});
thanhTab.style.cssText = 'display:flex; flex-wrap:wrap; gap:6px; margin:16px 0';

function moTab(i) {
  cacMuc.forEach((muc, j) => muc.hidden = i !== j);
  [...thanhTab.children].forEach((nut, j) => nut.style.opacity = i === j ? 1 : 0.5);
}

cacMuc.forEach((muc, i) => {
  thanhTab.append(tao('button', { textContent: muc.ten, onclick: () => moTab(i) }));
});
document.body.append(thanhTab, ...cacMuc);

veTatCa();
moTab(0);