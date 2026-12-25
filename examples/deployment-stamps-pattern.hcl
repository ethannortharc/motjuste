locals {
  stamps = {
    copy-1 = {
      app_version = "v7"
      bakeries    = ["old-mill", "rye-lane", "two-ovens"]
    }
    copy-2 = {
      app_version = "v7"
      bakeries    = ["crumbly", "dough-bay", "batch-9"]
    }
    copy-3 = {
      app_version = "v8" # one copy moves to v8 while the others stay on v7
      bakeries    = ["salt-loaf", "hearth", "plum-bun"]
    }
  }
}

# Each entry gets a full set of its own: app, queue and database
module "stamp" {
  source   = "./modules/stamp"
  for_each = local.stamps

  name        = "loafline-${each.key}"
  app_version = each.value.app_version
}

module "router" {
  source = "./modules/router"

  # Every bakery is sent to exactly one copy
  routes = merge([
    for key, stamp in local.stamps : {
      for bakery in stamp.bakeries : bakery => module.stamp[key].app_url
    }
  ]...)
}
