// 资源编排执行镜像里自带的 provider（白名单）。构建：deploy/scripts/build-images.sh --only provision-executor。
//
// 执行节点只在容器里从这个镜像的文件系统镜像目录安装 provider，不访问外网。模板用到别的 provider（或别的版本）时，
// 在这里加上，按下面「升级 provider」重新生成锁文件并重建镜像，再把执行节点的执行镜像换成新的摘要。
//
// provider 的地址就是模板「允许的 provider」里要填的源地址：
//   阿里云   registry.opentofu.org/aliyun/alicloud            （资源类型 alicloud_*）
//   腾讯云   registry.opentofu.org/tencentcloudstack/tencentcloud（资源类型 tencentcloud_*）
terraform {
  required_providers {
    alicloud = {
      source  = "registry.opentofu.org/aliyun/alicloud"
      version = "2.6.0"
    }
    tencentcloud = {
      source  = "registry.opentofu.org/tencentcloudstack/tencentcloud"
      version = "1.83.50"
    }
  }
}
