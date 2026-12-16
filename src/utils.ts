/** Tambah/hapus `item` dari `list`, lalu simpan lewat `set`. */
export function toggleItem(
  list: string[],
  set: (value: string[]) => void,
  item: string,
) {
  set(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
