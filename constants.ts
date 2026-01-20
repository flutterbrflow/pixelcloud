/**
 * Constantes e dados mock para o PixelCloud
 * Usado como fallback quando o backend não está disponível
 */
import { MediaItem, Album, UploadFile } from './types';

/**
 * Dados do usuário atual (mock)
 */
export const CURRENT_USER = {
  name: "John Doe",
  type: "Conta Pro",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCffyvuPzDPzpBwLjC3Rphl0G02uLzcf_6X3VOSiMk5jsaYCDzzl63noDIs-pLcSgY5jY7FeRFznUcnW5lcUwot-XZyiPn4EGDJVx1Opb6ueBepWXQJgNFsh7lv6cyddITIbwuWzpyXDjmKCFtyd4-DZhDWf37Pb_GeZ2hIFmx-IT_K7LDf50WQ3KOqhyE43wd9iL2ClFR6tgBqCxmLM_VbqUAJanAlNxAuD7c2RykSZzmIEL6_k7ZJoKy31feOTNXzAAVCQk7Gwiwm"
};

/**
 * Lista de mídias mock para demonstração
 */
export const MOCK_MEDIA: MediaItem[] = [
  // Hoje
  {
    id: "1",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhb8Fb1qQXmAk8CwH67wdeqjdNU-QiCNsats3v7mbtJvCm7EGFP-z9BnNtbyUlI7HiZmqZklyNIJ5Qe6veFa94vYcDD-DuwFPwZw2nLYv1evZxcYavjCU5MTai6htyMkQHuV6VFia-eFTY_3ENZiGg0Z7hAlUBioQDv9vAupoUFOrCffIILYbaxRPUa0n8JFdnX1wZHEtwu1mgqkQ_J-GQeQMyXseBPy5i6Xn5sXx6cBflgEwt4KSS8_Gk5CD3RF6Nidotj_RRJaxU",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhb8Fb1qQXmAk8CwH67wdeqjdNU-QiCNsats3v7mbtJvCm7EGFP-z9BnNtbyUlI7HiZmqZklyNIJ5Qe6veFa94vYcDD-DuwFPwZw2nLYv1evZxcYavjCU5MTai6htyMkQHuV6VFia-eFTY_3ENZiGg0Z7hAlUBioQDv9vAupoUFOrCffIILYbaxRPUa0n8JFdnX1wZHEtwu1mgqkQ_J-GQeQMyXseBPy5i6Xn5sXx6cBflgEwt4KSS8_Gk5CD3RF6Nidotj_RRJaxU",
    title: "Snowy Mountain",
    date: "2023-10-24T10:00:00",
    group: "Hoje",
    type: "image",
    isFavorite: false
  },
  {
    id: "2",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXRIpGE3plAcsX8-hLUqbg206CHfo4xLQj2x4fDxUL2lHogLxJ4gGxudsVlbCwIX5I1BlI1YGyOVpj_dMq4fK5y5sbSvOSRyp-XQE5d-iHl0P1w1RUlj9Vetgottlm1_l0EVsttgz1KSb0mnMyLVJcUXsOPxBQ1l15x3V0mMobTEm-ELxnqd1gnz-k577fZwbEpgZqrev3epfXaqEdRyX8xppZApfPFAC54iZfetSncSlKWaGjYOfXQFL8-P3TnjLUSNVfLe7PYKRt",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXRIpGE3plAcsX8-hLUqbg206CHfo4xLQj2x4fDxUL2lHogLxJ4gGxudsVlbCwIX5I1BlI1YGyOVpj_dMq4fK5y5sbSvOSRyp-XQE5d-iHl0P1w1RUlj9Vetgottlm1_l0EVsttgz1KSb0mnMyLVJcUXsOPxBQ1l15x3V0mMobTEm-ELxnqd1gnz-k577fZwbEpgZqrev3epfXaqEdRyX8xppZApfPFAC54iZfetSncSlKWaGjYOfXQFL8-P3TnjLUSNVfLe7PYKRt",
    title: "Hiker on Trail",
    date: "2023-10-24T11:00:00",
    group: "Hoje",
    type: "video",
    duration: "0:45",
    isFavorite: false
  },
  {
    id: "3",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZXgnZvCjItTuSysjJRm408erdrit8PHIk9vuDDXz8HNDdtcPqLZZPX-irqjGXzpExWKjI89ENVlWSJ_waAJ2IJSsmBfYK8Qnx586uEPQSi9iK1YC43idaYiU92Q8avhZzyAs_Osi1msc2-eQvZIkuGsBx6zPLnYBLxj2YEl4CG9jeiEOZW9dEHcvInedP8-aruzW_Zk76q_PsRffxlBmnj5ubjb7tyinTtnx-tHAjC7N6mM-OV3YX04hexsFPf2YhZdwQNwBTTEf1",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZXgnZvCjItTuSysjJRm408erdrit8PHIk9vuDDXz8HNDdtcPqLZZPX-irqjGXzpExWKjI89ENVlWSJ_waAJ2IJSsmBfYK8Qnx586uEPQSi9iK1YC43idaYiU92Q8avhZzyAs_Osi1msc2-eQvZIkuGsBx6zPLnYBLxj2YEl4CG9jeiEOZW9dEHcvInedP8-aruzW_Zk76q_PsRffxlBmnj5ubjb7tyinTtnx-tHAjC7N6mM-OV3YX04hexsFPf2YhZdwQNwBTTEf1",
    title: "Cliff Edge",
    date: "2023-10-24T12:00:00",
    group: "Hoje",
    type: "image",
    isFavorite: false
  },
  // Yesterday
  {
    id: "4",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCld9qxe30qsle-HVTZxIyeoWRPqt4tru49_4eVXxWJZtOMVsfLArZrY58U32_oErDh9yqauErUqQ9XzXZf0-3gylEMTmE3FWjQ4GiJq8icxcuSEhn6UTbfay5_fYsCMrSEjoYOg7hc-1i6G_WePcsQLr1ljKZXyqrNSiIsx2dKHYSQw48fViF_d_edJtwAxuZ8F70ET8x7kcxiQ-rXjxvC8P4F3P-joN45DI_xKZZ5irkX402v6v1diAfW23dtnwWGja257yLNHvx",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCld9qxe30qsle-HVTZxIyeoWRPqt4tru49_4eVXxWJZtOMVsfLArZrY58U32_oErDh9yqauErUqQ9XzXZf0-3gylEMTmE3FWjQ4GiJq8icxcuSEhn6UTbfay5_fYsCMrSEjoYOg7hc-1i6G_WePcsQLr1ljKZXyqrNSiIsx2dKHYSQw48fViF_d_edJtwAxuZ8F70ET8x7kcxiQ-rXjxvC8P4F3P-joN45DI_xKZZ5irkX402v6v1diAfW23dtnwWGja257yLNHvx",
    title: "Yosemite Valley",
    date: "2023-10-23T14:00:00",
    group: "Ontem",
    type: "image",
    isFavorite: false
  },
  {
    id: "5",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd6WgP5qmMU121p9xCD7Mt-tmeU__XNT6HR0obJrdhC4zktyZ3SiYa9Ox9QH3-Yc9EHWcGyiVc3x1HPlayQ0QNGpTp9L-ZDFAyaU-Rj-hX3fTLNMDpwPjZouICcO6wftEUOJhdt7FvMm1eDTFpbOjCv2HBf7I0Ewb7WVDzb4LobzWHfdCDNSgyWrCl28For_f3q7Z4FpaD18DbcUHqzrZeWxvDIJVEm-M6zhR8eA8jetk3fsbIzo5hHShDbs6Qp3obBskxDJCP7UvT",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd6WgP5qmMU121p9xCD7Mt-tmeU__XNT6HR0obJrdhC4zktyZ3SiYa9Ox9QH3-Yc9EHWcGyiVc3x1HPlayQ0QNGpTp9L-ZDFAyaU-Rj-hX3fTLNMDpwPjZouICcO6wftEUOJhdt7FvMm1eDTFpbOjCv2HBf7I0Ewb7WVDzb4LobzWHfdCDNSgyWrCl28For_f3q7Z4FpaD18DbcUHqzrZeWxvDIJVEm-M6zhR8eA8jetk3fsbIzo5hHShDbs6Qp3obBskxDJCP7UvT",
    title: "Foggy Forest",
    date: "2023-10-23T08:00:00",
    group: "Ontem",
    type: "image",
    isFavorite: true
  },
  {
    id: "6",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB7pJcwYf798zULAvzpZnDp4u29R4R78mekfbX_dFuhwnOUPudPSDMPofknktERaZKlLPU4Apc1Zd9L1Tm8gri6aGOnldWd59KrD6rlBRwg6z5-rhblMklxrrFN6zDvv6YWMkRq1uTQoaldTCqbHoV2mBvwwnY1HoHbzBbWmR7okQEA33khIMrvYsKr5WX78DnICRN-LZZJmqRGpJtLA6L4vDHX9rXejR-IL01UTPenxDxGKfDUOu9w3Yrdli0_facXBtoMsVqr9sd",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB7pJcwYf798zULAvzpZnDp4u29R4R78mekfbX_dFuhwnOUPudPSDMPofknktERaZKlLPU4Apc1Zd9L1Tm8gri6aGOnldWd59KrD6rlBRwg6z5-rhblMklxrrFN6zDvv6YWMkRq1uTQoaldTCqbHoV2mBvwwnY1HoHbzBbWmR7okQEA33khIMrvYsKr5WX78DnICRN-LZZJmqRGpJtLA6L4vDHX9rXejR-IL01UTPenxDxGKfDUOu9w3Yrdli0_facXBtoMsVqr9sd",
    title: "Lake Reflection",
    date: "2023-10-23T16:00:00",
    group: "Ontem",
    type: "video",
    duration: "2:14",
    isFavorite: false
  },
  // September 2023
  {
    id: "7",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYsMot9YbVEn7k0vDlMejQmXJKg46U-G7aFP_HuDa7lyFlr5kApJDUDje__gtZKJGKmyNB_DSgLU5e9n1cM68kwaQ3g8KvM1IHqPWYLtEP5Jq3ItNv52MfcbHAca68sdw9rAf3QJpf7iwI-LL1DwEedcHcHY6kfVcSZEV2oKuf8xK8hW9FAwSIvXbLUnGlHkH-If8mNt9uzdNRnCvi2YMrZ8Yq0isn7wNFE2jOwc56YrDvobwyjpGoxqq7-VxTdZT22EsA-9tk0Iu9",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYsMot9YbVEn7k0vDlMejQmXJKg46U-G7aFP_HuDa7lyFlr5kApJDUDje__gtZKJGKmyNB_DSgLU5e9n1cM68kwaQ3g8KvM1IHqPWYLtEP5Jq3ItNv52MfcbHAca68sdw9rAf3QJpf7iwI-LL1DwEedcHcHY6kfVcSZEV2oKuf8xK8hW9FAwSIvXbLUnGlHkH-If8mNt9uzdNRnCvi2YMrZ8Yq0isn7wNFE2jOwc56YrDvobwyjpGoxqq7-VxTdZT22EsA-9tk0Iu9",
    title: "Fuji Mountain",
    date: "2023-09-15T18:00:00",
    group: "Setembro de 2023",
    type: "image",
    isFavorite: false,
    metadata: {
      width: 6000,
      height: 4000,
      size: "24.2 MP",
      iso: "100",
      aperture: "f/1.8",
      shutter: "1/200s",
      camera: "Sony A7III",
      lens: "FE 35mm f/1.8"
    }
  },
  {
    id: "8",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ1V3-NRU3mXyDbrMFyIO2D3ILVL1tfA1xuRnL3pFgtotgOuoqFxrvSuC0qeOvjzEGddp-vZva6RKffDg8k35ZPQJnAb97vMX9_34D1VS6GXvn2RVeKhLOH7MMcVMrAoMkZhZAnbATnbfHzv2oqBYQGxbfyA_JdLYK09oZOPsOahQtbTnwh70KllsvLVDvilBhQpwZikdZnC6kGQWD6o0yJyQ8vyIIaTuV2TaogwP1Iax02a18svSug_ue7YOJ9DPUTFsvPzkPiekU",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6qtfmMQhEieRLJeg0ki-XYAxHXVDCrBHhYtSrf7DcToubR4LVz2tHPGBIJnEhBGuTJUHXvkcgYU-BYtRAJw1lUTY7sklFNnG50nNOQA8V3J73JqHJpUiCTrDNE49fUQssyPtO1MiFo-3pnnlcj_Ax9oP_NOPHDxnGB9S1r21_m6NVs4P0AOTX3PVapyQyCAvn5PeDPmEv-0Y_rHCHKyV-LKEx_QmvMYxhHwT8-ePvQC8LlSlWuFDqdIhfYOrRsUo-4p6S-vHQYGqX",
    title: "Misty Layers",
    date: "2023-09-21T14:30:00",
    group: "Setembro de 2023",
    type: "image",
    isFavorite: true,
    metadata: {
      width: 6000,
      height: 4000,
      size: "8.4 MB",
      iso: "100",
      aperture: "f/1.8",
      shutter: "1/200s",
      camera: "Sony A7III",
      lens: "FE 35mm f/1.8"
    }
  },
  {
    id: "9",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ05wKQasOTjBYAFX5MHIJv6PE0BuLIdTIBx68kOfo_0NtmavJsump33eo6riV2xGQyP96PcX-AO0QIcyRvXMMBIJo0O59VLhuULQ7iqOZgXMf-WYjIuq8VI1lW1uog81At_jafuV2voIAJ15SucjMXv03rKu6xRieyfhgPwtD_vYoMtRncTbHBtkVVx8WFPdxvo14uR-SPNOoXPPnOYd5YwtWLRbnDJRFAPFq8t2UrBoxti3T86w1nuyzM4GsVYnT2LgS98ZMqlMW",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ05wKQasOTjBYAFX5MHIJv6PE0BuLIdTIBx68kOfo_0NtmavJsump33eo6riV2xGQyP96PcX-AO0QIcyRvXMMBIJo0O59VLhuULQ7iqOZgXMf-WYjIuq8VI1lW1uog81At_jafuV2voIAJ15SucjMXv03rKu6xRieyfhgPwtD_vYoMtRncTbHBtkVVx8WFPdxvo14uR-SPNOoXPPnOYd5YwtWLRbnDJRFAPFq8t2UrBoxti3T86w1nuyzM4GsVYnT2LgS98ZMqlMW",
    title: "Sunset",
    date: "2023-09-22T19:00:00",
    group: "Setembro de 2023",
    type: "image",
    isFavorite: false
  },
  {
    id: "10",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLY2YUNlsdV-Cu-tfme5lbATqjSy-hlXVAITicfRCrAjejFcdDcav5tPHaMOVzdS0aED4fm7rVumvdeWprMZgq02Eq1nxAoyW9Hg982GrbjFtH0FeKYX83j4GnK2J62bPqevepSAeC1Y6ApFqr9SRSp-Jm63rV7R4w3C5vOrN4j2KX07t82mblBV-7rWpKxgxgUqkvVj4z4eCoBeoaDOY2iNs4IEGnTXZowejcxER1Ao-n-Gy9Smes43HfQBPFbdiJofUxS5_IyzVq",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLY2YUNlsdV-Cu-tfme5lbATqjSy-hlXVAITicfRCrAjejFcdDcav5tPHaMOVzdS0aED4fm7rVumvdeWprMZgq02Eq1nxAoyW9Hg982GrbjFtH0FeKYX83j4GnK2J62bPqevepSAeC1Y6ApFqr9SRSp-Jm63rV7R4w3C5vOrN4j2KX07t82mblBV-7rWpKxgxgUqkvVj4z4eCoBeoaDOY2iNs4IEGnTXZowejcxER1Ao-n-Gy9Smes43HfQBPFbdiJofUxS5_IyzVq",
    title: "Autumn Road",
    date: "2023-09-23T11:00:00",
    group: "Setembro de 2023",
    type: "image",
    isFavorite: false
  }
];

export const SMART_ALBUMS: Album[] = [
  {
    id: "s1",
    title: "Pessoas e Pets",
    count: 42,
    type: "smart",
    smartType: "people",
    coverUrl: "",
    previewImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4eSQzY952fBINDMNGoP9Uz8ncyKRQvOXseBMz_T0v92_rHPtBprEvsZlbdJ3ikbilmOMXI7NRpVcu3QOMqs8dYws7ybWcLKTLReCMLAvucUzGyaEpLRkiYTiJqGcf0gQOUU3vnUZpDqkwnU2vZZ6hbP8VvP6q3YiSSVPH2LyqgmIKoJETv1x5QsR_tCD-qdg23uBcLBqc75kXObiMyNXfKfpthB1_vtPZzMvWxbT2UDdIYGPK3jcIkLW3oYpHOkilER7Zj_bxjmN3",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ40fuVjxxtN1TlRWZata7yPrFbO7MPaLrG9QjYtcLKaNz1EEvhO9j5hDtqFrMtdp1AobxpF_4lGyeIsyaZNSHtuPwmdUf9xyJY1sR2CZfPsF9k5FUlPtQtdK54rYVAMf5N6O8yIT5SC8mlNT-BxJEG-d5FEIUOF-PM7NEIZVrpGvXUPZ7ZHtflv4FVfgp5AJcEVEmJV6xGxhF_ajEsm2hGewpPI2MkHLRGknc_Wmc_yNfQaW-ezG_6zk72yV6cumbvnvLToYJaqTm",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBU6qVMjQZAPvhypjEs9FB61k4gC2OpBlwEntMKSpBZwAXVkSeJaMpoyREebEdIcfuETdAkPER2MJ45dCebhmSo53gfFaPbwvzqzaIOq5tqUx2lIa6401a4ReKw-qD7UhQaydkL5vh4L_1qumUjv0_dxio3vYYUuMXfsc8-XUIy1e7gcRnMh5u1TrZp7gvzm2sH9xkixInbmRmfghFxcmvameY2kPqGdgIfKzAYj6nB0_NQJauWQmyvzHVFmPWgOHxZjMSVnKlEzOZr",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAb16Oa2IeV0Mlgpf74dQbWiXT4xIUc_-l5IAyf7eku37hNfJ8oQIZaE7Aaht8VLXXp5GVehQ0k0iLoZJ0c9KkVbCAmb7Ro7sGPi-de52XlTMa2ip2JMesZOkWfRkkw70P4FkxKluC0c7rzLiViHPKvouFujn0OZM5eTUwgx3Y4n-fLztNP0Fvs_F8BI-x0S2vFzd93dMkMa19eGVXwAVQaVnkjSfRz9_WcZOUqdMRBiI755UZXyKuGEwyfDEHSBBLMY8QLJKZS-V4a"
    ]
  },
  {
    id: "s2",
    title: "Lugares",
    count: 15,
    type: "smart",
    smartType: "places",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBls4EOjwck5wzpAz12Yb0n1ShVP0NWvPnTDOB2TqNZfxPd7MkCDy0V_GEtXLt4rumbyhs7EQzAZWUYifWry4P2RSxFLwUYglTJxUsjzGaSbmTjLe7G-jnmhGQz-5HO4-6uTSBgc_ZgMP5-o51PusSbUAqQl1Lw8U3Em3H4Pv0aQWh_CF4xmDDzwyY-8jQeKc7o6c5Q8BizhYTwh5VsmZVfmgQ4e2_89Ghbc49DIryCuWGtkg-v9trGgTEFjIitqOrXKdnJoL6SJJGt"
  },
  {
    id: "s3",
    title: "Favoritos",
    count: 328,
    type: "smart",
    smartType: "favorites",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIxhDM7Xll5LMvYBj7CVK8-Tu2pi-5i_Qjk8lMR4DqEMBLCcZWXNc48I413mwBP_JnEXh7Xu1NrIrWPe_up7HT56xQxSBH_bEdJSQD95S7wp-X-2cdkLQHcsOSYCaSeifYai6MCJi5FqC498o39lWMWfMW0SUBqjiI6vp6KvlQKQYcG_B0pBFew0gahR_VXWy1jVX6IqcWbwodmMaZj5RvRjKIWLaczBHDEYGpO3RsTOF4Mw1wsY8HEqOxiHV4hO0_IlHPwiGo89w2"
  },
  {
    id: "s4",
    title: "Adicionados Recentemente",
    count: 0, // Dynamic label "Últimos 30 Dias"
    type: "smart",
    smartType: "recent",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC9_m5JLb23eJ6AdRoMtmhZPt8pX7jZakIjITJR5f8FqmnQtglCnuynz-Uaucucbua3JAx8i06Ux3sNhSDJClXWt-rkZCOzW4TtaYFTclDoXyyt476fbohwCO4cgrwCl7xqJjB59Z1C4p-AACjqI2ZWvZSoznF3aO-OkzeDI8GOnhIh8seWxk1cH-3kIV76MvAf_VNmwQxFz73TfRSS77jHXaWsZW-YeyuShtV1CtqfG7-XMd6_DuB8mt1sIIoBea_htH9nBuVLzAi"
  }
];

export const USER_ALBUMS: Album[] = [
  {
    id: "u1",
    title: "Férias de Verão 2023",
    count: 145,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyOdhcrz7wFfccNSm0v_zIhYmdlRyhRu-YHd46KjVbegdDDJ_34oVG0P7Vy0JImk6JpRmYVA3qfc4L2JQ6ZVb__0LFz__utjEzcZmeMtVmmAVu69DdrmkedyClrNoKqPqRfgEAzYI3gFvR4mlMG38pDnoqPcJAvX0ko8qoK-LuCGowvswb9VaTTlMHsf3DMLyFvIBCL00Ac21Nf4hH6B9PdS2J982whdfDG8OJzNdyb3zCHkq7uha5HPUL2SfmPMjNkcRJikpO8Cz_"
  },
  {
    id: "u2",
    title: "Projeto de Arquitetura",
    count: 42,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn-Yp18Op4MnA4x6pu1pWSD12tuWZZvLQNe2xM7GNhCE4A_k28aunhE4iwT7iQP4eG18jJ8vnySO8Oe-KmmVukGU7GftmQOCSnMNThgc4nU60fKxpUqqukrwXlqwm_T0Tjq5NFlfy6q9XJRsgoiOTWOCbNbu867LuSR-Bk-YvKR_QwuHTs1YqLwInEuV02QA56K1Qn0TYrEnWjsLgUYa7_Szw6O0bkd1fAI2UTD-_1D1gInkVknBKatZfyMbagjnBxr1-_IrxhnKZI"
  },
  {
    id: "u3",
    title: "Reunião de Família",
    count: 89,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCw8nIm49rdxA-Z3l4dlVc4Oj2hCBRcFCHRWzq-qOPxd8yYv-6O86QkIXRoEmrRbqZPcW24nRQFhVqDZ6yBF18tu8rytXSUTUrORJVFz_dcbkNb14JtZ-JlHQZMfihKTBRCcVs7ABgHkZurFa0ULhDOzotTjXTrx_wANsCrgTm4pQsT0uXiPNQyd2nwtTW5mCmQDStlFe3JL4EoI58SF3gIZiEmTOZ20DCEDqga8f72HOKdVyh9qCRa6TafoxslHSuoDozt4M15BY6B"
  },
  {
    id: "u4",
    title: "Wallpapers Diversos",
    count: 204,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBY5rxAZ1Yz707K_gHnClC_NkaXVnstYltzfUTIMfbanppO-CIv5Hjh410TgEHsshBLmhbIpWmsmVigjmmLSUF5dR4lHKreLpRKMC86lg2TUmXMMqDY76n15GKb-ovXs6iDe8xdfwagAAsGARpQqmbaxDDRfH6I-EMLgT7R3C86IvJyQd3JFnmyJGcWKOZPvOb9Rl2zPPXvBZNujQ6mgRWLrWeEuK3K3WrRNK5uZhZkgrrskGJcloINcAZNORQsc9U3bTOGTir2zV24x"
  },
  {
    id: "u5",
    title: "Viagem de Inverno",
    count: 56,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK_p7ecp3kYF2si68juaRvCCtKctj9K2ncbE4qhxUNLXB-yvIv3NDwYGGSEkLC7SrDvvJ4x5Bx5M4Ntmf_BQk5bgWhDc5IlqHK9nXVpmFA84H6-l2OVabOAgjpR_sxxbQm19hZ8MqOGC464KRTo8TYwRgxzGtzTNqhfQ7YCt2A87PUHglCoi8DS8P56eDADRbHJylmYa-eewxQ0voJNZM2p6kn3bJjNEoLoXm5FVjlzOLh_yEsw4kZbMT0pQ3pZDZgPAD83v9DEH0p"
  },
  {
    id: "u6",
    title: "Fotografia de Comida",
    count: 32,
    type: "user",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYwYqAAQP5YSf8BYZTk0Iu4lH23Lg9bx18pbZ_ir5aOwVKLnIMqNVZc0mWsLXjIs_qjJ-PkUMu4hH6UWYrF41tV8hJ0isJ8LO3wzDGVnRjQ9dV8A2KHu3wUNckMAf7YnvHJr5z2ZejbpSphcQGZGoG_xdXenu7fBrgqSPnykgb-j3GT9NBWV9vOjsaVhNVhbPcTlh1hOgh0Nhd2DcPYjHV0MLTyj_Ha9btYkHzI0SL_xQ8Uh5QdYyciY-fJTk5GdvhS5fuaRAVD1x7"
  }
];

export const MOCK_UPLOADS: UploadFile[] = [
  {
    id: "f1",
    name: "IMG_8293_Mountain_Hike.jpg",
    size: "4.2 MB",
    previewUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxKNvKpcCdBsWoNFqLrY1jpSuQDNE5iHlwXhhlrpKDfl53QNDN7M5tKS4obEcw8lNp_07sZI6H2p-aUCOMumBZJp-c-aTA-ktSP4AGsEd0rqfWvDhlWx-dEDGeWhi8dRbWyUfMAK7r5Uk5uj_g_0SXY4xQOogIZNIDPZjlZBwT821dLDBcImWrlzZIi2hpPa6lIhhxp-2FsUTJvlfMI_FE2O_PAS35-4yaGxr49xzzS3Ds3S5s2NY0Ktzy0Cy1TGR2Bw8g62tVTJZy",
    status: 'uploading',
    progress: 45
  },
  {
    id: "f2",
    name: "DCIM_20240315.png",
    size: "1.8 MB",
    previewUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJzqSnO16opVtAlWqrbHLHTAJvOSedYts1119QwbQyrDJQwWtBZQ_TwhmIEsLtxobAEcd4FKJaDkWqb2xuTmIl2A33v1oD3X7BYmO3i5rUSNCwkL0mV6pcvdJd95VXELvXFyhCEWdPQCq16IwQ6zm3NgmcEvoRmhUWJ5589T6DDc2O4V9zpHwwjaAkHecBC1renSZbAvEdbNw_GhuGhFUws-BnzCNdyzgth42XVL20d_3ErsibI7jKT65mjw00pBLNqXtexlfuY7Qy",
    status: 'completed',
    progress: 100
  },
  {
    id: "f3",
    name: "Family_Video_4K.mkv",
    size: "105 MB",
    previewUrl: "",
    status: 'error',
    progress: 0,
    errorMessage: "Formato de arquivo não suportado"
  },
  {
    id: "f4",
    name: "Waterfall_Trip.jpg",
    size: "8.5 MB",
    previewUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuADVEMbVD6y92t2SjJIlq6VkL0La95lJ1tH3asp7atEdP-6SjokOv0Gxh9PO9sKpg8U4k_F9hw5vxXxN-CHp12a0cIDnEcKTT2A0olXGU7xpBAp-OC3LsO6PBo9M63whlGpkW2kpIgSvs_QKkE2FWPRj5lfAA_9_ff2IN8zxMQB_RHy9Y9FfubwwGao6wA2pgEsKk-eduzLGmiZz0K_jyP-z8bYEQJkv-OT44FEojviTPzh3IgqRlOogm2nCpXYV58s3vqSWK-5C-b_",
    status: 'pending',
    progress: 0
  }
];
