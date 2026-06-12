const API = {
  async getData() {
    let response = await fetch("data/dataBahanAjar.json");

    return await response.json();
  },
};
