(function (global) {
  const base = () => AppConfig.API_BASE_URL;
  const unwrap = (res) => (res && typeof res === "object" && "data" in res ? res.data : res);

  const Api = {
    getUsers() {
      return $.ajax({
        url: base() + "/users",
        method: "GET",
        dataType: "json"
      }).then(unwrap);
    },

    getUserById(id) {
      return $.ajax({
        url: base() + "/users/" + id,
        method: "GET",
        dataType: "json"
      }).then(unwrap);
    },

    createUser(user) {
      return $.ajax({
        url: base() + "/users",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(user)
      }).then(unwrap);
    },

    updateUser(id, user) {
      return $.ajax({
        url: base() + "/users/" + id,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(user)
      }).then(unwrap);
    },

    deleteUser(id) {
      return $.ajax({
        url: base() + "/users/" + id,
        method: "DELETE"
      }).then(unwrap);
    }
  };

  global.Api = Api;
})(window);
