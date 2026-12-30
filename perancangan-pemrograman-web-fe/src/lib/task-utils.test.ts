import { describe, expect, test } from 'vitest';
import type { Task } from '../types/task';
import { countTasks, filterTasks, formatDate } from './task-utils';

// Data contoh yang dipakai di beberapa test
const tasks: Task[] = [
  {
    id: '1',
    title: 'Belajar Prisma',
    description: 'Baca dokumentasi',
    priority: 'high',
    done: true,
    createdAt: '2026-08-01',
    updatedAt: '2026-08-01',
  },
  {
    id: '2',
    title: 'Beli buku',
    description: null,
    priority: 'low',
    done: false,
    createdAt: '2026-08-02',
    updatedAt: '2026-08-02',
  },
  {
    id: '3',
    title: 'Rapat kelompok',
    description: 'Bahas tugas web',
    priority: 'medium',
    done: false,
    createdAt: '2026-08-03',
    updatedAt: '2026-08-03',
  },
];

describe('filterTasks', () => {
  test('menemukan task berdasarkan judul tanpa membedakan huruf besar/kecil', () => {
    // Arrange
    const keyword = 'PRISMA';

    // Act
    const result = filterTasks(tasks, keyword);

    // Assert
    expect(result).toEqual([tasks[0]]);
  });

  test('menemukan task berdasarkan deskripsi', () => {
    // Arrange
    const keyword = 'tugas web';

    // Act
    const result = filterTasks(tasks, keyword);

    // Assert
    expect(result).toEqual([tasks[2]]);
  });

  test('mengembalikan semua task jika kata kunci hanya spasi', () => {
    // Arrange
    const keyword = '   ';

    // Act
    const result = filterTasks(tasks, keyword);

    // Assert
    expect(result).toEqual(tasks);
  });

  test('mengembalikan array kosong jika tidak ada yang cocok', () => {
    // Arrange
    const keyword = 'liburan';

    // Act
    const result = filterTasks(tasks, keyword);

    // Assert
    expect(result).toEqual([]);
  });
});

describe('countTasks', () => {
  test('menghitung total, selesai, dan berjalan', () => {
    // Arrange
    const input = tasks;

    // Act
    const result = countTasks(input);

    // Assert
    expect(result).toEqual({ total: 3, done: 1, pending: 2 });
  });

  test('menghasilkan pending 0 jika semua task selesai', () => {
    // Arrange
    const input = tasks.map((task) => ({ ...task, done: true }));

    // Act
    const result = countTasks(input);

    // Assert
    expect(result).toEqual({ total: 3, done: 3, pending: 0 });
  });

  test('menghasilkan semua angka 0 jika daftar kosong', () => {
    // Arrange
    const input: Task[] = [];

    // Act
    const result = countTasks(input);

    // Assert
    expect(result).toEqual({ total: 0, done: 0, pending: 0 });
  });
});

describe('formatDate', () => {
  test('mengubah tanggal ISO menjadi format Indonesia', () => {
    // Arrange
    const iso = '2026-08-17T05:00:00.000Z';

    // Act
    const result = formatDate(iso);

    // Assert
    expect(result).toBe('17 Agu');
  });

  test('mengembalikan null jika tanggal kosong', () => {
    // Arrange
    const iso = null;

    // Act
    const result = formatDate(iso);

    // Assert
    expect(result).toBeNull();
  });

  test('mengembalikan null jika tanggal tidak valid', () => {
    // Arrange
    const iso = 'bukan-tanggal';

    // Act
    const result = formatDate(iso);

    // Assert
    expect(result).toBeNull();
  });
});
