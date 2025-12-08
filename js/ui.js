(function (global) {
  const Ui = {
    showToast(message, type = "success") {
      const $toast = $("#toast");
      $toast.removeClass("success error").addClass(type);
      $toast.text(message).fadeIn(150);

      setTimeout(() => $toast.fadeOut(200), 2500);
    },

    clearForm() {
      $("#userId").val("");
      $("#username").val("");
      $("#email").val("");
      $("#status").val("ACTIVE");
      $("tr.editing").removeClass("editing");
    },

    getFormData() {
      return {
        username: $("#username").val(),
        email: $("#email").val(),
        status: $("#status").val()
      };
    },

    fillFormFromRow($row) {
      $("tr.editing").removeClass("editing");
      $row.addClass("editing");

      const id = $row.data("id");
      const username = $row.find("td:nth-child(2)").text();
      const email = $row.find("td:nth-child(3)").text();
      const statusText = $row.find(".pill").text().trim().toUpperCase();

      $("#userId").val(id);
      $("#username").val(username);
      $("#email").val(email);
      $("#status").val(statusText);

      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    renderUsers(users) {
      const $tbody = $("#userTableBody");
      $tbody.empty();

      if (!users || users.length === 0) {
        $tbody.append(
          `<tr><td colspan="5" style="text-align:center; color:#9ca3af;">No users</td></tr>`
        );
        return;
      }

      users.forEach(user => {
        const status = (user.status || "UNKNOWN").toUpperCase();
        const isActive = status === "ACTIVE";

        const row = `
          <tr data-id="${user.id}">
            <td>${user.id}</td>
            <td>${user.username || ""}</td>
            <td>${user.email || ""}</td>
            <td>
              <span class="status-dot ${isActive ? "status-dot-online" : "status-dot-offline"}"></span>
              <span class="pill ${isActive ? "pill-active" : "pill-inactive"}">${status}</span>
            </td>
            <td>
              <button class="btn btn-outline btn-small btn-edit">Edit</button>
              <button class="btn btn-danger btn-small btn-delete-row">Delete</button>
            </td>
          </tr>
        `;
        
        $tbody.append(row);

      });
    },

    filterTable(query) {
      query = query.toLowerCase();

      $("#userTableBody tr").each(function () {
        const username = $(this).find("td:nth-child(2)").text().toLowerCase();
        const email = $(this).find("td:nth-child(3)").text().toLowerCase();

        if (username.includes(query) || email.includes(query)) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
    }
  };

  global.Ui = Ui;
})(window);
