const BASE_URL = "http://127.0.0.1:5000";


export const getRooms = async () => {
  const res = await fetch(`${BASE_URL}/rooms`);
  return res.json();
};


export const getMessages = async (roomId) => {
  const res = await fetch(`${BASE_URL}/messages/${roomId}`);
  return res.json();
};


export const sendMessage = async (data) => {
  const res = await fetch(`${BASE_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};


export const sendToAI = async (message) => {
  const res = await fetch(`${BASE_URL}/ai-chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  return res.json();
};
