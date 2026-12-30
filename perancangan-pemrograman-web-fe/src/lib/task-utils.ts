import type { Task } from '../types/task';

// Kumpulan fungsi murni: hasilnya hanya bergantung pada input,
// dan tidak mengubah data yang dikirim ke dalamnya.

// Mencari task yang judul atau deskripsinya mengandung kata kunci.
export function filterTasks(tasks: Task[], keyword: string): Task[] {
  const search = keyword.trim().toLowerCase();

  if (search === '') {
    return tasks;
  }

  return tasks.filter((task) => {
    const title = task.title.toLowerCase();
    const description = (task.description ?? '').toLowerCase();
    return title.includes(search) || description.includes(search);
  });
}

// Menghitung jumlah semua task, yang selesai, dan yang masih berjalan.
export function countTasks(tasks: Task[]) {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const pending = total - done;

  return { total, done, pending };
}

// Mengubah tanggal ISO menjadi format pendek, contoh: "17 Agu".
export function formatDate(iso?: string | null): string | null {
  if (!iso) {
    return null;
  }

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}
