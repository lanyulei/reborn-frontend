# Collection setup

When the applications do not report traces yet, [Instrumentation](/telemetry/collect) generates the installation manifests for the collection components and shows which services have logs and which have traces. The platform only generates the manifests; it does not install anything in the cluster for you: review them and apply them yourself. For the concepts and the overall flow see [Logs and traces overview](telemetry-overview.md).

Opening the page needs the "Instrumentation" menu permission; generating the manifests needs the "Generate manifests" permission.

## Choose an instrumentation method {#mode}

Neither method changes application code:

| Method                                      | How                                                               | Suits                                                      | Cost                                                                                                                                               |
| ------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenTelemetry Operator auto-instrumentation | The Operator injects language agents into pods automatically      | Java, Python, Node.js and .NET apps that want in-app spans | cert-manager and the OpenTelemetry Operator must be installed first; after adding the annotation the workload needs a rolling restart              |
| eBPF (Grafana Beyla)                        | Deployed as a DaemonSet, observes HTTP / gRPC calls in the kernel | Any language, or apps that are inconvenient to restart     | Only inbound and outbound calls, no in-app spans; needs privileged containers and the host PID namespace, and has node kernel version requirements |

## Generate the manifests {#render}

1. Choose the "Instrumentation method" and fill in the form below.
2. Click "Generate".
3. Review the "Generated manifests" file by file; you can copy or download each.
4. Apply them to the cluster in the order given in [Apply the manifests](#apply).

| Field                                     | Meaning                                                                                                                            | Default and limits                |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| "Install namespace"                       | Which namespace of the cluster the components are installed in                                                                     | Required, a valid namespace name  |
| "Cluster name"                            | Written to the `k8s.cluster.name` attribute of the collected data; must match the cluster name used in access scope and link rules | Required, up to 63 characters     |
| "Trace endpoint"                          | OTLP endpoint of the backend: a full URL for HTTP, `host:port` for gRPC                                                            | Required                          |
| "Log endpoint"                            | OTLP endpoint for logs                                                                                                             | Optional; empty collects no logs  |
| "Metrics Remote Write URL"                | When set, request rate, error rate and duration metrics are generated from traces and written to this Prometheus Remote Write URL  | Optional; empty generates none    |
| "Sampling ratio"                          | How many traces are kept                                                                                                           | 0 to 1, default 0.1               |
| "Languages to auto-instrument"            | Only shown for the OpenTelemetry Operator method; one injection annotation is generated per selected language                      |                                   |
| "Resources for the collection components" | CPU and memory requests and limits of the components, for example `100m`, `128Mi`                                                  | Optional; empty uses the defaults |

> [!TIP]
> The "Cluster name" must match the name the cluster is registered under on the container platform and the cluster names written in access scope and link rules; otherwise cluster-scoped rules and jumps will not line up.

## Apply the manifests {#apply}

The generated files fall into four kinds, each with a usage hint above it:

| Kind                 | Usage                                                                              |
| -------------------- | ---------------------------------------------------------------------------------- |
| Commands             | Run in order in a terminal that can reach the cluster                              |
| Helm values          | Pass with `-f` when installing the Helm Chart                                      |
| Kubernetes manifest  | Apply to the cluster with `kubectl apply -f`                                       |
| Injection annotation | Add to the `annotations` of the workload's pod template, then do a rolling restart |

For example, apply a downloaded manifest to the cluster:

```bash
kubectl apply -f collector.yaml
```

The yellow question-mark icon next to the card title holds "Before you start"; hover over it (or focus it with the keyboard) to expand. It lists the points for the method you chose; go through them before applying:

- Auto-instrumentation only applies to newly created pods; after adding the annotation the workload needs a rolling restart.
- Collection adds CPU, memory and startup time; the higher the sampling ratio, the higher the overhead.
- At a low sampling ratio, intermittent problems may not be captured.
- eBPF collection needs privileged containers; make sure the security policy of the cluster allows it.

> [!WARNING]
> Verify in a non-production environment first and tell the developers involved in advance before rolling out to production.

## Check coverage {#coverage}

"Coverage" at the bottom of the page confirms that collection is working:

1. Select a log data source and / or a trace data source, and a time range.
2. The list shows, per service, whether there were logs and traces in that window; the summary above gives the number of services without logs and without traces.

Notes:

- Only services within your data scope are counted.
- With more than 500 services only the first 500 are shown.
- Services are identified by the "Service" field of the data source field mapping; when the same service has different names in logs and traces it counts as two services.

When a freshly instrumented service does not show up, first confirm that the workload has been restarted and has request traffic, then click "Refresh".
