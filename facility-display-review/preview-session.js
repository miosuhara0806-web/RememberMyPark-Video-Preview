(() => {
  "use strict";

  // 同じGitHub Pagesホストの正式版と保存先を共有しない。
  let data = null;
  const memory = {
    getItem() { return data; },
    setItem(_key, value) { data = value; }
  };
  const save = window.ParkSave;
  const { load, write } = save;
  save.load = () => load(memory);
  save.write = state => write(state, memory);
})();
