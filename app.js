const $ = id => document.getElementById(id);
function veDong(tbody, cacO) {
  const tr = document.createElement('tr');
  for (const giaTri of cacO) {
    const td = document.createElement('td');
    td.append(giaTri);
    tr.append(td);
  }
  tbody.append(tr);
}

function veSanPham() {
  $('ds').textContent = '';
  for (const sp of db.sanPham) veDong($('ds'), [sp.ten, sp.donVi]);
}

function veTatCa() {
  veSanPham();
}
function khiGui(idForm, xuLy) {
  $(idForm).addEventListener('submit', e => {
    e.preventDefault();
    try {
      xuLy();
      e.target.reset();
      veTatCa();
    } catch (loi) {
      alert(loi.message);
    }
  });
}

khiGui('form-sp', () => themSanPham($('ten').value, $('don-vi').value));
veTatCa();
function napLuaChon(idSelect, ds, nhan) {
  const o = $(idSelect);
  o.textContent = '';
  for (const x of ds) o.add(new Option(nhan(x), x.id));
}
const veTatCa1 = veTatCa;
veTatCa = () => {
  veTatCa1();
  napLuaChon('n-sp', db.sanPham, sp => sp.ten);
};
khiGui('form-nhap', () =>
  nhapHang($('n-sp').value, Number($('n-sl').value), Number($('n-gia').value), $('n-hsd').value));
veTatCa();
const veTatCa2 = veTatCa;
veTatCa = () => {
  veTatCa2();
  $('ds-ton').textContent = '';
  for (const lo of loConHang())
    veDong($('ds-ton'), [tenSP(lo.spId), lo.hsd, tonLo(lo), trangThai(lo)]);
};
veTatCa();
const veTatCa3 = veTatCa;
veTatCa = () => {
  veTatCa3();
  napLuaChon('x-sp', db.sanPham, sp => sp.ten);
};
khiGui('form-xuat', () => xuatDung($('x-sp').value, Number($('x-sl').value)));
veTatCa();
const tien = n => Math.round(n).toLocaleString('vi-VN') + ' đ';
const veTatCa4 = veTatCa;
veTatCa = () => {
  veTatCa4();
  napLuaChon('d-lo', loConHang(), lo => tenSP(lo.spId) + ', HSD ' + lo.hsd + ', còn ' + tonLo(lo));
  const t = thongKe();
  $('tk').textContent = 'Nhập: ' + tien(t.nhap) + ' | Dùng: ' + tien(t.xuat)
    + ' | Hủy: ' + tien(t.huy) + ' | Lệch kiểm kê: ' + tien(t.lech);
};
khiGui('form-dc', () => dieuChinh($('d-lo').value, $('d-loai').value, Number($('d-sl').value)));
veTatCa();
function veSanPham() {
  $('ds').textContent = '';
  for (const sp of db.sanPham) {
    const nut = document.createElement('button');
    nut.textContent = 'Xóa';
    nut.onclick = () => {
      if (!confirm('Xóa ' + sp.ten + ' cùng toàn bộ lô và lịch sử? Không khôi phục được.')) return;
      try {
        xoaSanPham(sp.id);
        veTatCa();
      } catch (loi) {
        alert(loi.message);
      }
    };
    veDong($('ds'), [sp.ten, sp.donVi, nut]);
  }
}

