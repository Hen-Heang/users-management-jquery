$(function () {

  function refreshUsers(showToast = true) {
    Api.getUsers()
      .done(users => {
        Ui.renderUsers(users);
        if (showToast) Ui.showToast("Users loaded", "success");
      })
      .fail(err => {
        console.error(err);
        Ui.showToast("Failed to load users", "error");
      });
  }

  // === button events ===

  $("#btnRefresh").on("click", () => refreshUsers(true));

  $("#btnCreate").on("click", () => {
    const user = Ui.getFormData();

    Api.createUser(user)
      .done(() => {
        Ui.showToast("User created", "success");
        Ui.clearForm();
        refreshUsers(false);
      })
      .fail(err => {
        console.error(err);
        Ui.showToast("Failed to create user", "error");
      });
  });

  $("#btnUpdate").on("click", () => {
    const id = $("#userId").val();
    if (!id) {
      Ui.showToast("ID is required for update", "error");
      return;
    }
    const user = Ui.getFormData();

    Api.updateUser(id, user)
      .done(() => {
        Ui.showToast("User updated", "success");
        Ui.clearForm();
        refreshUsers(false);
      })
      .fail(err => {
        console.error(err);
        Ui.showToast("Failed to update user", "error");
      });
  });

  $("#btnDelete").on("click", () => {
    const id = $("#userId").val();
    if (!id) {
      Ui.showToast("ID is required for delete", "error");
      return;
    }
    if (!confirm("Delete user ID " + id + "?")) return;

    Api.deleteUser(id)
      .done(() => {
        Ui.showToast("User deleted", "success");
        Ui.clearForm();
        refreshUsers(false);
      })
      .fail(err => {
        console.error(err);
        Ui.showToast("Failed to delete user", "error");
      });
  });

  $("#btnClear").on("click", () => Ui.clearForm());

  $("#searchInput").on("input", function () {
    Ui.filterTable($(this).val());
  });

  // === table row events ===

  $("#userTableBody").on("click", ".btn-edit", function () {
    const $row = $(this).closest("tr");
    Ui.fillFormFromRow($row);
  });

  $("#userTableBody").on("click", ".btn-delete-row", function () {
    const $row = $(this).closest("tr");
    const id = $row.data("id");
    if (!confirm("Delete user ID " + id + "?")) return;

    Api.deleteUser(id)
      .done(() => {
        Ui.showToast("User deleted", "success");
        refreshUsers(false);
      })
      .fail(err => {
        console.error(err);
        Ui.showToast("Failed to delete user", "error");
      });
  });

  // === initial load ===
  refreshUsers(false);
});
