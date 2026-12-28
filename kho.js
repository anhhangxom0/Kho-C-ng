const KHOA = 'kho-cong-hoc';
const db = JSON.parse(localStorage.getItem(KHOA))
        || { sanPham: [], lo: [], phieu: [] };

function luu() {
  localStorage.setItem(KHOA, JSON.stringify(db));
}
function taoId() {
  return Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}
function themSanPham(ten, donVi) {
  ten = ten.trim();
  if (!ten) throw new Error('Chưa nhập tên sản phẩm.');
  const trung = db.sanPham.some(sp => sp.ten.toLowerCase() === ten.toLowerCase());
  if (trung) throw new Error('Sản phẩm đã tồn tại.');
  db.sanPham.push({ id: taoId(), ten, donVi });
  luu();
}
function homNay() {
  return new Date().toLocaleDateString('sv-SE');
}
function nhapHang(spId, sl, gia, hsd) {
  if (!db.sanPham.some(sp => sp.id === spId)) throw new Error('Chọn sản phẩm.');
  if (!(sl > 0)) throw new Error('Số lượng phải lớn hơn 0.');
  if (!(gia > 0)) throw new Error('Đơn giá phải lớn hơn 0.');
  if (!hsd || hsd < homNay()) throw new Error('HSD không được trước hôm nay.');
  db.lo.push({ id: taoId(), spId, slNhap: sl, gia, hsd, ngayNhap: homNay() });
  luu();
}
const lamTron = x => Math.round(x * 1000) / 1000;
function tonLo(lo) {
  const thayDoi = db.phieu
    .filter(p => p.loId === lo.id)
    .reduce((tong, p) => tong + p.sl, 0);
  return lamTron(lo.slNhap + thayDoi);
}
function trangThai(lo) {
  if (lo.hsd < homNay()) return 'Hết hạn';
  const soNgay = (new Date(lo.hsd) - new Date(homNay())) / 86400000;
  return soNgay <= 2 ? 'Sắp hết hạn' : 'Còn hạn';
}
const tenSP = id => db.sanPham.find(sp => sp.id === id).ten;
const loConHang = () => db.lo
  .filter(lo => tonLo(lo) > 0)
  .sort((a, b) => a.hsd.localeCompare(b.hsd));
function ghiPhieu(loai, lo, sl) {
  db.phieu.push({ id: taoId(), loai, loId: lo.id, sl, gia: lo.gia, ngay: homNay() });
}
function xuatDung(spId, sl) {
  if (!(sl > 0)) throw new Error('Số lượng phải lớn hơn 0.');
  const cacLo = loConHang().filter(lo => lo.spId === spId && lo.hsd >= homNay());
  const co = lamTron(cacLo.reduce((t, lo) => t + tonLo(lo), 0));
  if (sl > co) throw new Error('Không đủ hàng còn hạn, chỉ còn ' + co + '.');
  let can = sl;
  for (const lo of cacLo) {
    if (can <= 0) break;
    const lay = Math.min(can, tonLo(lo));
    ghiPhieu('xuat', lo, -lay);
    can = lamTron(can - lay);
  }
  luu();
}
function dieuChinh(loId, loai, so) {
  const lo = db.lo.find(x => x.id === loId);
  if (!lo) throw new Error('Chọn lô.');
  const ton = tonLo(lo);
  if (loai === 'huy') {
    if (!(so > 0) || so > ton) throw new Error('Số hủy phải từ trên 0 đến ' + ton + '.');
    ghiPhieu('huy', lo, -so);
  } else {
    if (!(so >= 0)) throw new Error('Số đếm không được âm.');
    ghiPhieu('kiemke', lo, lamTron(so - ton));
  }
  luu();
}
function thongKe() {
  const tong = loai => db.phieu
    .filter(p => p.loai === loai)
    .reduce((t, p) => t + p.sl * p.gia, 0);
  return {
    nhap: db.lo.reduce((t, lo) => t + lo.slNhap * lo.gia, 0),
    xuat: -tong('xuat'),
    huy: -tong('huy'),
    lech: tong('kiemke')
  };
}
function xoaSanPham(id) {
  const maLo = db.lo.filter(lo => lo.spId === id).map(lo => lo.id);

  db.phieu = db.phieu.filter(p => !maLo.includes(p.loId));
  db.lo = db.lo.filter(lo => lo.spId !== id);
  db.sanPham = db.sanPham.filter(sp => sp.id !== id);
  luu();
}