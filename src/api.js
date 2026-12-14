// Every error thrown here carries a Vietnamese message safe to show the user.
export async function api(path, options) {
  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new Error('Không kết nối được máy chủ. Vui lòng thử lại.');
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
  return body;
}

export const USER = 'Nam';
export const formatDate = (isoDate) => isoDate.split('-').reverse().join('/');
