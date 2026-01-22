import { Incident } from './types';

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "JP-8821",
    title: "MG Road Main Junction",
    location: "Ward 12 - MG Road",
    timeAgo: "2m ago",
    description: "Deep structural fracture detected. Monsoon risk index: 0.89",
    severity: "critical",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAib2qxf1F_6H4EJnXiP339XQkxwBtE9wdEoUlvzt4Hrrec81Tc88kaavL5ExVoHgn7rBhzoC8a9Ws94lKuIE9vk8Wh2HNNQR89YYBcLKPhQQ87xsbp3DalXxfZhIsNW0gEwT8D1J5LPKhvGmHw5Xv6yuaen74Gkod_fkEiaLXNpvH7_MwINuRJGxmY5zoFJGj2LACOTfzixzLX74ovWN4A_0XC_M0u7xoAfMV5ASGCNII3G_X2d_XIRddVRhQVeCHvBzD2X6z_Lw",
    riskIndex: 0.89,
    lat: 19.0760,
    lng: 72.8777
  },
  {
    id: "JP-8819",
    title: "Sector 4 Junction",
    location: "Ward 08 • North Zone",
    timeAgo: "1 hr ago",
    description: "Repaired road surface sector 4",
    severity: "fixed",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwzARuNuzNRRbRDaGAk7QQzhSvW8ou0ZVzBFC_5zrUsXyxRMGXnvZXbDsWpaYqCT-F8iO3ML5cCnv4-kyA8SQALxI-XBMlZQTCCrK5eQREvVuE6oJ_y5SmWlno5XQ6kSKSA1GrzHqcj-DZSaB--v7L63Unba5jjnSHPNSGE2_jLFldad-OTWmY6kIca6ZMcoK6Ek7YasbHZFGMrBKnWZ32R-8wECgga67Fq1a3PPIChGearLqY9F3ff1ZslilEmKNq-FzSEORRiQ",
    lat: 19.1136, 
    lng: 72.8697
  },
  {
    id: "JP-8790",
    title: "Station Road Main",
    location: "Ward 11 • West Zone",
    timeAgo: "4 hrs ago",
    description: "Deep pothole near station road entrance",
    severity: "critical",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQcw-E0FV2lddYfHPTz92IXp3TBGlWj1zq4YviCqGDpSp5_JYGkQYz-DALezeYajOGTmLLhbZJmnJ1pt42XMEPE6ETbFtGOhQdryS2J_42oK2fAnGZ4gaGWypVq4557RX6AHu_FvT6fd1PzpXiaQVMJT23v9p5zr7IYBL0MQ6Lyo0rxxp4CRI5csa08gWDDxAuH88vpBxI70-K2IU5fKTZ0fpPWNKYB9REtUjE8c1w5q_Ymj-r7Nf54rzahE5GuGFzhfI-3nBSyw",
    lat: 19.0596,
    lng: 72.8295
  },
  {
    id: "JP-8822",
    title: "Civil Lines Ave",
    location: "Ward 4 - Civil Lines",
    timeAgo: "14m ago",
    description: "Water logging initiated pavement erosion.",
    severity: "major",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyEgDgm85CYSDMKbhHe58KbWBe-whJssH6Q1t6MUt5Od1Tl69NybUml1Xm61PJQI-m42BFNUPDOGcYtzQATNwFeHGk7Y56esOYmHlk42YPqXG1LK8XpFtXbp3JBzxEdYP1L_2YGQlCYGWJTz4r-4uWhSqEhmLiNI6jUk80Vv-1PcSGWoSuZwPD1VRVPAKejS0aMmm6RPa_b2DdO-V5FDIu4N3L-7JTiXhxbS6iIGvR74zmZZir_qFBXXGohmX0kX0aO5VwhPxcYw",
    lat: 19.0178, 
    lng: 72.8478
  },
  {
    id: "JP-8785",
    title: "Old Town Lane",
    location: "Ward 03 • Heritage Zone",
    timeAgo: "5 hrs ago",
    description: "Narrow lane infrastructure damage",
    severity: "critical",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBu27i61PN3bP98NfTCMIddnvK-ogLNVTg1zGUoeOjtUYvaI4zBWgmkLl5bDdjwfyBtus08Pe1fqvez5vlJFhrD4oYwpNNmPPhXzLeiyTmSZSZf-0h380Xk8IdrwXwypgNx3X7NURVMJpmKGqDHfL91o-U85_YF86qTJ_YiF8VaBPA59ENQoW8UvDxCKGXuFKp4re6FcRRF54J--vVE77UXx_kBQ-9b9dSjFoAD5TEb6OCV7I20v14CjtZ__6wlNcMIoH50mMvKKA",
    lat: 18.9220, 
    lng: 72.8347
  },
  {
    id: "JP-8780",
    title: "North Avenue",
    location: "Ward 19 • North Zone",
    timeAgo: "8 hrs ago",
    description: "Repaved north avenue road",
    severity: "fixed",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMBe-uV-K1a2PYnaVHxx5ZJUtDouA9tEY-OqvMjYux4F5qfXjYzwYDtRgQlsuGvVOVWDivjI2Nd7Mh8BqoN-MXAmI0SUtrhd0CG-k-CGKOCw3QJyqK7k-3gwVi70mhtiDEepBrYVi32PtdhBDT20b39Vpcu8QCvjRnDIxSOjirCZlp3EX_kzqt4NCbHQh9CtbFLTm-nx2SAve9TeiKt0dn7twnx8LzVB1EJhtE8xpFVMcru14HAmpcBBp2ZOOBHyW_91Dag6nk_Q",
    lat: 19.2183, 
    lng: 72.8600
  },
  {
    id: "JP-8772",
    title: "Market Square",
    location: "Ward 22 • South Zone",
    timeAgo: "1 day ago",
    description: "Completed civic works market square",
    severity: "fixed",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8ZpSUxJlkh8CMy1hXfWhqtwpGiNXOUUVNoxuKKCvlsYpt2JczYGS2WnAtGvXDWXSn6blTtKz-vFzkJa2em1iHEqpWzLIg64zam02VZ4MOrp7O9KX_WumkHW2aNOxEBE2eF9NlvVE-2UigfU6rMk9M7cGgUs3ve9A1kYLeNkieZjS06cQSW0Uuyc8KcF8Vp_fFr_YQxLCZfy1UgRgYU3bC84bNC_QBGE7h14KPpCZax-kmjXHimMkWK-Qob3OD93WwU8tLTAqGZQ",
    lat: 18.9690, 
    lng: 72.8205
  }
];

export const PROFILE_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCejp_AZEEqHr9xu8Va5AtG7baV7Ojkw3DrXe4cMY5PnzXXY4QRINLT1pzM6jvnY2ClPAZn4OjesA8s0ROME7X55VpRrpuA7SWjtfmnzG6iqgSeEpKem1FhhEyv9mKwLST66p_MSIpyMkhSK9SAcSyKvBHsI27kLhM349cUmrtj2jTdwqu0-icxIbYuUD8GV3ccS7yCs84rLY-Z9mXkcfRcgD7xLJB9u-BZz1DDQLDTqcVN-jS7B0Fpr_Icv2RaHzDi8ZQCN1hXlg";

// Route coordinates from Bandra West to Nariman Point (approximate)
export const MOCK_ROUTE: [number, number][] = [
    [19.0596, 72.8295], // Bandra
    [19.0330, 72.8100], // Sea Link
    [19.0178, 72.8478], // Worli
    [18.9690, 72.8205], // Mahalaxmi
    [18.9220, 72.8347]  // Nariman Point
];