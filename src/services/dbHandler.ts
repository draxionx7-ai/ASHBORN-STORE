export const fetchDatabase = async (table: string) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (table === 'users') {
    return [
      { id: 'ASH-123', email: 'user1@example.com', role: 'user', credits: 100, isBanned: false },
      { id: 'ASH-999', email: 'king@ashborn.com', role: 'king', credits: 9999, isBanned: false }
    ];
  }
  if (table === 'uploads') {
    return [
      { id: 'UPL-01', title: 'Cyber Tool v1', category: 'TOOLS', price: 50 },
      { id: 'UPL-02', title: 'Mod Menu Beta', category: 'MOD APK', price: 200 }
    ];
  }
  if (table === 'tasks') {
    return [
      { id: 'TSK-01', title: 'Visit Website', reward: 50, type: 'url' },
      { id: 'TSK-02', title: 'Join Telegram', reward: 100, type: 'telegram' }
    ];
  }
  if (table === 'vouchers') {
    return [
      { id: 'VCH-01', code: 'KING100', value: 100, uses: 10 },
      { id: 'VCH-02', code: 'WELCOME50', value: 50, uses: 100 }
    ];
  }
  return [];
};

export const updateRecord = async (table: string, id: string | number, updates: any) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log(`[DB] Updated ${table} record ${id} with:`, updates);
  
  // Dispatch custom event for global state sync
  window.dispatchEvent(new CustomEvent('db-updated', { 
    detail: { table, id, updates } 
  }));
  
  return { success: true };
};

export const deleteRecord = async (table: string, id: string | number) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log(`[DB] Deleted ${table} record ${id}`);
  
  // Dispatch custom event for global state sync
  window.dispatchEvent(new CustomEvent('db-deleted', { 
    detail: { table, id } 
  }));
  
  return { success: true };
};

export const insertRecord = async (table: string, data: any) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log(`[DB] Inserted into ${table}:`, data);
  
  // Dispatch custom event for global state sync
  window.dispatchEvent(new CustomEvent('db-inserted', { 
    detail: { table, data } 
  }));
  
  return { success: true, id: Date.now() };
};
