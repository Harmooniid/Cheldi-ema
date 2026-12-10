import {useEffect, useMemo, useRef, useState} from "react"

interface IGuestItem {
  id: string
  name: string
  slug: string
  sent: boolean
}

const MAX_GUESTS = 100
const STORAGE_KEY_GUESTS = "cheldi_ema_guest_list_v3"
const STORAGE_KEY_TEMPLATE = "cheldi_ema_wa_template_v1"

const INITIAL_GUEST_NAMES: string[] = [
  "Dinar Zahra Dilaulhaj dan Suami",
  "Hana Fauziyah",
  "Haolatul Mubarokah",
  "Malwa Samrotunnisa",
  "Silmi Maulida",
  "Hana Aryanti",
  "Siti Syahra Syabani",
  "Arini Sugiarti",
  "Th Dina Mulyaningsih dan Suami",
  "Th Hilma Aslamiyahh",
  "Th Ima Hidayaturohmah dan Suami",
  "Th Ita Ai Nuron dan Suami",
  "Nadia Khoiriyah",
  "Th Nazmilatul Fuadah dan Suami",
  "Rai Ismatul Azizah",
  "Ranita Adipia",
  "Sri Andini",
  "Ririn Irnawati",
  "Th. Iqna Manarotul Huda",
  "Rina Izem",
  "Selawati",
  "Mmh Haol",
  "Firdaus Nur Falah",
  "Alya Anjani",
  "Anik Zakiyatul Fadilah",
  "Nina Rohimah",
  "Ihsan Nurhidayat",
  "Burhan Kamaludin",
  "Th Malwa Muakromah dan Suami",
  "Sulis Solehah",
  "Annisa Afrilevita",
  "Andini dan Suami",
  "Nisa Dewi",
  "Adela Putri",
  "Zia Rahmawati",
  "Lusy",
  "Suherna Nugraha",
  "Zidan Lesmana",
  "Keluarga Besar Aki Bakri Family (Bandung/Ciamis/Tasik)",
  "Melvi",
  "Regan",
  "Hani Meilani (Imel)",
  "Selly Febrianti",
  "Siti",
  "Ikhwan",
  "Teti Nurlaela Sari",
  "Ike Nurlaela",
  "Apsal",
  "Th Onin dan Suami",
  "Th Ai Mimin",
  "Santiyah Manbaul Huda",
  "Teman Manba Angkatan 2018/2019",
  "Hamada (Alumni Manbaul Huda)",
  "Elsa Silvia",
  "Mmh Ismi",
  "Mmh Tasya",
  "Salwa Sabilatulmuna",
  "Salwa Fauzia",
  "Ng Dalva",
  "Shofa",
  "Etin Kartini",
  "Elis Lisnawati",
  "Susi Susilawati",
  "Dian Nurhadiansah",
  "Ifda Ipadatul Huda",
  "Th Hola",
  "Ita Susilawati",
  "Alice Salsabila",
  "Nada Jinani",
  "Fitri Nurwahidah Noer",
  "Th. Nurhasanah",
  "Windi Cahya Ningrum",
  "Anwar Faizurrohman",
  "Lutfi Satria",
  "Barjo",
  "Herlina",
  "Septian Ramadhan",
  "Teman-teman SMP Asyujaiyah Angkatan 2016/2017",
  "Erna Ernawati",
  "Zam Zam Nurzamil",
  "Elis S P",
  "Muhamad Rifqi Wabarik",
  "Silmi Zamzami",
  "Hasbi Alaika",
  "Finahafida",
  "Riva (Ipot)",
  "Th Nenden",
  "Th Febi & Mg. Misbah",
  "Th Hani",
  "Rudi H.",
  "Muspik Nurul Falah",
  "Wahyu Ali Padilah",
  "Th Uqoy dan Suami",
  "Th Yuni dan Suami",
  "Th Didah dan Suami",
]

const DEFAULT_TEMPLATE = `Assalamu'alaikum Warahmatullahi Wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i {nama}

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:

*Cheldi Nursalsabil & Ng. Ema Nurhamidah*
Rabu, 30 Desember 2026

Berikut link undangan kami untuk info lengkap acara:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh`

const toSlug = (raw: string): string => {
  return raw
    .trim()
    .toLowerCase()
    .replace(/&/g, "dan")
    .replace(/[\/\\]+/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

const buildInitialGuests = (): IGuestItem[] =>
  INITIAL_GUEST_NAMES.map((name, idx) => ({
    id: `init-${idx + 1}`,
    name,
    slug: toSlug(name),
    sent: false,
  }))

const hasRequiredPlaceholders = (text: string) =>
  /\{nama\}/i.test(text) && /\{link\}/i.test(text)

interface IQuotaPieChartProps {
  sent: number
  unsent: number
  remaining: number
  totalQuota: number
}

const QuotaPieChart = ({
  sent,
  unsent,
  remaining,
  totalQuota,
}: IQuotaPieChartProps) => {
  const radius = 42
  const strokeWidth = 16
  const circumference = 2 * Math.PI * radius

  const segments = [
    {label: "Terkirim", count: sent, color: "#059669"},
    {label: "Belum Dikirim", count: unsent, color: "#DB7B2C"},
    {label: "Sisa Kuota", count: remaining, color: "#E7D9CE"},
  ]

  let cumulativeOffset = 0
  const usedCount = sent + unsent

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-base-orange/15">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-bold text-base-font">
          Ringkasan Kuota Undangan
        </h2>
        <span className="text-[10px] font-semibold text-base-font/60">
          Maks. {totalQuota} tamu
        </span>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative w-[112px] h-[112px] flex-shrink-0">
          <svg
            viewBox="0 0 112 112"
            className="w-full h-full -rotate-90"
            aria-label="Chart kuota undangan"
          >
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke="#F3EAE2"
              strokeWidth={strokeWidth}
            />
            {segments.map((seg) => {
              const fraction = totalQuota > 0 ? seg.count / totalQuota : 0
              const dashLength = fraction * circumference
              const offset = cumulativeOffset
              cumulativeOffset += dashLength
              if (seg.count <= 0) return null
              return (
                <circle
                  key={seg.label}
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${dashLength} ${circumference}`}
                  strokeDashoffset={-offset}
                  className="transition-all duration-500"
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-lg font-bold leading-none text-base-font">
              {usedCount}
            </span>
            <span className="text-[10px] text-base-font/55 mt-0.5">
              / {totalQuota}
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-2.5">
          {segments.map((seg) => {
            const pct =
              totalQuota > 0 ? Math.round((seg.count / totalQuota) * 100) : 0
            return (
              <div
                key={seg.label}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{backgroundColor: seg.color}}
                  />
                  <span className="text-[11px] text-base-font/80 truncate">
                    {seg.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-xs font-bold text-base-font">
                    {seg.count}
                  </span>
                  <span className="text-[10px] text-base-font/50 w-8 text-right">
                    ({pct}%)
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const renderHighlightedTemplate = (text: string) => {
  const parts = text.split(/(\{nama\}|\{link\})/gi)
  return parts.map((part, i) => {
    if (/^\{nama\}$/i.test(part) || /^\{link\}$/i.test(part)) {
      return (
        <span
          key={i}
          className="inline-block bg-base-orange/15 text-base-orange font-bold px-1.5 py-0.2 rounded"
        >
          {part}
        </span>
      )
    }
    return <span key={i}>{part}</span>
  })
}

const GuestSharePage = () => {
  const [guests, setGuests] = useState<IGuestItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GUESTS)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
      return buildInitialGuests()
    } catch {
      return buildInitialGuests()
    }
  })

  const [template, setTemplate] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TEMPLATE)
      if (saved && hasRequiredPlaceholders(saved)) return saved
      return DEFAULT_TEMPLATE
    } catch {
      return DEFAULT_TEMPLATE
    }
  })

  const [newGuestName, setNewGuestName] = useState("")
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "unsent" | "sent">("all")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState("")

  // Template edit states
  const [isEditingTemplate, setIsEditingTemplate] = useState(false)
  const [draftTemplate, setDraftTemplate] = useState(template)
  const [templateGuardNotice, setTemplateGuardNotice] = useState<string | null>(
    null,
  )

  // Unified modal popups
  const [confirmDeleteGuest, setConfirmDeleteGuest] =
    useState<IGuestItem | null>(null)
  const [addedPopupName, setAddedPopupName] = useState<string | null>(null)
  const [confirmTemplateAction, setConfirmTemplateAction] = useState<
    "cancel" | "save" | null
  >(null)
  const [templateSavedPopup, setTemplateSavedPopup] = useState(false)

  const [toast, setToast] = useState<string | null>(null)
  const [sentSnackbar, setSentSnackbar] = useState<{
    id: string
    name: string
  } | null>(null)
  const snackbarTimerRef = useRef<number | null>(null)

  const baseUrl = useMemo(() => {
    if (typeof window === "undefined") return "https://cheldi-ema.vercel.app"
    return window.location.origin
  }, [])

  const remainingSlots = Math.max(0, MAX_GUESTS - guests.length)
  const sentCount = useMemo(
    () => guests.filter((g) => g.sent).length,
    [guests],
  )
  const unsentCount = guests.length - sentCount

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GUESTS, JSON.stringify(guests))
    } catch {
      // ignore storage quota errors
    }
  }, [guests])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TEMPLATE, template)
    } catch {
      // ignore storage quota errors
    }
  }, [template])

  const triggerToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2000)
  }

  const triggerGuardNotice = (msg: string) => {
    setTemplateGuardNotice(msg)
    window.setTimeout(() => {
      setTemplateGuardNotice((prev) => (prev === msg ? null : prev))
    }, 2400)
  }

  const copyToClipboard = async (text: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const temp = document.createElement("textarea")
        temp.value = text
        document.body.appendChild(temp)
        temp.select()
        document.execCommand("copy")
        document.body.removeChild(temp)
      }
      triggerToast(label)
    } catch {
      triggerToast("Gagal menyalin teks")
    }
  }

  const handleAddGuest = () => {
    if (remainingSlots <= 0) {
      triggerToast(`Batas maksimal ${MAX_GUESTS} tamu sudah tercapai`)
      return
    }

    const name = newGuestName.trim()
    if (!name) return

    const slug = toSlug(name)
    if (!slug) {
      triggerToast("Nama tamu tidak valid")
      return
    }

    if (guests.some((g) => g.slug === slug)) {
      triggerToast("Nama tamu sudah ada di daftar")
      return
    }

    const newItem: IGuestItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      slug,
      sent: false,
    }

    setGuests((prev) => [newItem, ...prev])
    setNewGuestName("")
    setAddedPopupName(name)
  }

  const startEditGuest = (guest: IGuestItem) => {
    setEditingId(guest.id)
    setEditingName(guest.name)
  }

  const cancelEditGuest = () => {
    setEditingId(null)
    setEditingName("")
  }

  const saveEditGuest = (id: string) => {
    const trimmed = editingName.trim()
    if (!trimmed) {
      triggerToast("Nama tamu tidak boleh kosong")
      return
    }
    const newSlug = toSlug(trimmed)
    if (!newSlug) {
      triggerToast("Nama tamu tidak valid")
      return
    }
    const duplicate = guests.some((g) => g.id !== id && g.slug === newSlug)
    if (duplicate) {
      triggerToast("Nama/link tamu sudah digunakan tamu lain")
      return
    }
    setGuests((prev) =>
      prev.map((item) =>
        item.id === id ? {...item, name: trimmed, slug: newSlug} : item,
      ),
    )
    setEditingId(null)
    setEditingName("")
    triggerToast("Nama tamu diperbarui")
  }

  // Template edit handlers with hard protection for {nama} and {link}
  const handleStartEditTemplate = () => {
    setDraftTemplate(template)
    setTemplateGuardNotice(null)
    setIsEditingTemplate(true)
  }

  const handleDraftTemplateChange = (nextValue: string) => {
    const hasNama = /\{nama\}/i.test(nextValue)
    const hasLink = /\{link\}/i.test(nextValue)

    if (!hasNama || !hasLink) {
      const missing =
        !hasNama && !hasLink
          ? "{nama} dan {link}"
          : !hasNama
            ? "{nama}"
            : "{link}"
      triggerGuardNotice(
        `Keyword ${missing} dikunci dan tidak dapat dihapus atau diubah.`,
      )
      return
    }

    setDraftTemplate(nextValue)
  }

  const handleRequestCancelTemplate = () => {
    if (draftTemplate === template) {
      setIsEditingTemplate(false)
      setTemplateGuardNotice(null)
      return
    }
    setConfirmTemplateAction("cancel")
  }

  const handleRequestSaveTemplate = () => {
    if (!hasRequiredPlaceholders(draftTemplate)) {
      triggerGuardNotice(
        "Keyword {nama} dan {link} wajib ada di dalam template pesan.",
      )
      return
    }
    setConfirmTemplateAction("save")
  }

  const handleConfirmTemplateAction = () => {
    if (confirmTemplateAction === "cancel") {
      setDraftTemplate(template)
      setIsEditingTemplate(false)
      setTemplateGuardNotice(null)
      setConfirmTemplateAction(null)
      triggerToast("Perubahan template dibatalkan")
    } else if (confirmTemplateAction === "save") {
      setTemplate(draftTemplate)
      setIsEditingTemplate(false)
      setTemplateGuardNotice(null)
      setConfirmTemplateAction(null)
      setTemplateSavedPopup(true)
    }
  }

  const buildLink = (slug: string) => `${baseUrl}/${slug}`

  const buildMessage = (guest: IGuestItem) => {
    const link = buildLink(guest.slug)
    return template
      .replace(/\{nama\}/gi, guest.name)
      .replace(/\{link\}/gi, link)
  }

  const showSentSnackbar = (guest: IGuestItem) => {
    setToast(null)
    setSentSnackbar({id: guest.id, name: guest.name})
    if (snackbarTimerRef.current) {
      window.clearTimeout(snackbarTimerRef.current)
    }
    snackbarTimerRef.current = window.setTimeout(() => {
      setSentSnackbar(null)
    }, 5000)
  }

  const dismissSentSnackbar = () => {
    if (snackbarTimerRef.current) {
      window.clearTimeout(snackbarTimerRef.current)
    }
    setSentSnackbar(null)
  }

  const undoSentSnackbar = () => {
    if (!sentSnackbar) return
    const targetId = sentSnackbar.id
    const targetName = sentSnackbar.name
    dismissSentSnackbar()
    setGuests((prev) =>
      prev.map((item) =>
        item.id === targetId ? {...item, sent: false} : item,
      ),
    )
    triggerToast(`Status terkirim "${targetName}" dibatalkan`)
  }

  const handleShareWA = (guest: IGuestItem) => {
    const message = buildMessage(guest)
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    if (!guest.sent) {
      setGuests((prev) =>
        prev.map((item) =>
          item.id === guest.id ? {...item, sent: true} : item,
        ),
      )
      showSentSnackbar(guest)
    }
    window.open(waUrl, "_blank", "noopener,noreferrer")
  }

  const toggleSent = (id: string) => {
    const target = guests.find((item) => item.id === id)
    if (!target) return
    const nextSent = !target.sent
    setGuests((prev) =>
      prev.map((item) =>
        item.id === id ? {...item, sent: nextSent} : item,
      ),
    )
    if (nextSent) {
      showSentSnackbar(target)
    } else if (sentSnackbar?.id === id) {
      dismissSentSnackbar()
    }
  }

  const confirmDelete = () => {
    if (!confirmDeleteGuest) return
    if (editingId === confirmDeleteGuest.id) cancelEditGuest()
    if (sentSnackbar?.id === confirmDeleteGuest.id) dismissSentSnackbar()
    setGuests((prev) =>
      prev.filter((item) => item.id !== confirmDeleteGuest.id),
    )
    triggerToast(`"${confirmDeleteGuest.name}" dihapus`)
    setConfirmDeleteGuest(null)
  }

  const filteredGuests = useMemo(() => {
    const q = search.trim().toLowerCase()
    return guests
      .filter((g) => {
        if (filter === "sent" && !g.sent) return false
        if (filter === "unsent" && g.sent) return false
        if (q && !g.name.toLowerCase().includes(q) && !g.slug.includes(q)) {
          return false
        }
        return true
      })
      .sort((a, b) => Number(a.sent) - Number(b.sent))
  }, [guests, search, filter])

  return (
    <div className="min-h-screen bg-base-pink/60 py-8 px-4 text-base-font">
      <div className="max-w-lg mx-auto flex flex-col gap-4">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-base-orange/15 text-center">
          <p className="text-[11px] uppercase tracking-widest text-base-font/60 mb-1">
            Daftar Tamu Undangan
          </p>
          <h1 className="font-higuen text-[32px] text-base-orange leading-tight">
            Cheldi & Ng. Ema
          </h1>
          <p className="text-xs text-base-font/70 mt-1">
            Buat, edit, & bagikan link undangan personal ke WhatsApp
          </p>
        </div>

        {/* Pie Chart Kuota & Status */}
        <QuotaPieChart
          sent={sentCount}
          unsent={unsentCount}
          remaining={remainingSlots}
          totalQuota={MAX_GUESTS}
        />

        {/* Form Tambah Tamu (Simple) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-base-orange/15 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-base-font">
              Tambah Tamu
            </label>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                remainingSlots === 0
                  ? "bg-red-100 text-red-600"
                  : "bg-base-pink text-base-orange"
              }`}
            >
              Sisa kuota: {remainingSlots} tamu
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newGuestName}
              onChange={(e) => setNewGuestName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddGuest()
              }}
              disabled={remainingSlots === 0}
              placeholder={
                remainingSlots === 0
                  ? `Batas maksimal ${MAX_GUESTS} tamu sudah penuh`
                  : "Ketik nama tamu undangan..."
              }
              className="flex-1 rounded-xl border border-base-orange/30 bg-base-orange-1 px-3.5 py-2.5 text-xs focus:outline-none focus:border-base-orange disabled:opacity-60"
            />
            <button
              type="button"
              aria-label="Tambah tamu"
              title="Tambah tamu"
              disabled={remainingSlots === 0 || !newGuestName.trim()}
              onClick={handleAddGuest}
              className="w-10 h-10 flex-shrink-0 rounded-xl bg-base-orange text-white flex items-center justify-center shadow-sm active:scale-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5V19M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Template Pesan Undangan (Mode View / Edit + Lock {nama} & {link}) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-base-orange/15 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-base-font">
              Template Pesan Undangan
            </label>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                isEditingTemplate
                  ? "bg-amber-100 text-amber-700"
                  : "bg-base-pink text-base-orange"
              }`}
            >
              {isEditingTemplate ? "Mode Edit" : "Tersimpan"}
            </span>
          </div>

          <p className="text-[10px] text-base-font/65">
            Keyword{" "}
            <code className="bg-base-pink text-base-orange font-semibold px-1 rounded">
              {"{nama}"}
            </code>{" "}
            dan{" "}
            <code className="bg-base-pink text-base-orange font-semibold px-1 rounded">
              {"{link}"}
            </code>{" "}
            dikunci otomatis agar tidak terhapus.
          </p>

          {isEditingTemplate ? (
            <>
              <textarea
                value={draftTemplate}
                onChange={(e) => handleDraftTemplateChange(e.target.value)}
                rows={8}
                className="w-full rounded-xl border border-base-orange bg-base-orange-1 px-3 py-2.5 text-[11px] leading-relaxed focus:outline-none resize-y"
              />
              {templateGuardNotice && (
                <div className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                  {templateGuardNotice}
                </div>
              )}
              <div className="flex gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={handleRequestCancelTemplate}
                  className="flex-1 py-2 px-3 rounded-xl border border-base-font/20 text-base-font/75 bg-white hover:bg-gray-50 text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleRequestSaveTemplate}
                  className="flex-1 py-2 px-3 rounded-xl bg-base-orange hover:bg-base-orange/90 text-white text-xs font-bold transition"
                >
                  Save
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="w-full rounded-xl border border-base-orange/20 bg-base-orange-1/70 px-3 py-2.5 text-[11px] leading-relaxed whitespace-pre-wrap max-h-[210px] overflow-y-auto text-base-font/90">
                {renderHighlightedTemplate(template)}
              </div>
              <button
                type="button"
                onClick={handleStartEditTemplate}
                className="w-full py-2 px-3 rounded-xl border border-base-orange/40 text-base-orange bg-white hover:bg-base-pink/50 text-xs font-bold transition"
              >
                Edit Template Pesan
              </button>
            </>
          )}
        </div>

        {/* List Tamu */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-base-orange/15 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-base-font">
                Daftar Tamu ({guests.length}/{MAX_GUESTS})
              </h2>
              <p className="text-[10px] text-base-font/60">
                Terkirim: {sentCount} &bull; Belum: {unsentCount}
              </p>
            </div>
            <div className="flex gap-1 bg-base-pink/70 p-1 rounded-lg text-[10px] font-semibold">
              {(
                [
                  {key: "all", label: "Semua"},
                  {key: "unsent", label: "Belum"},
                  {key: "sent", label: "Terkirim"},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-2.5 py-1 rounded-md transition ${
                    filter === tab.key
                      ? "bg-base-orange text-white"
                      : "text-base-font/70"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {guests.length > 0 && (
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama tamu..."
              className="w-full rounded-xl border border-base-orange/25 bg-base-orange-1 px-3.5 py-2 text-xs focus:outline-none focus:border-base-orange"
            />
          )}

          {filteredGuests.length === 0 ? (
            <div className="text-center py-8 text-xs text-base-font/50">
              {guests.length === 0
                ? "Belum ada tamu. Tambahkan nama tamu di atas ya!"
                : "Tidak ada tamu yang cocok dengan filter/pencarian."}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredGuests.map((guest) => {
                const link = buildLink(guest.slug)
                const isEditing = editingId === guest.id
                return (
                  <div
                    key={guest.id}
                    className={`rounded-xl border p-3.5 flex flex-col gap-2.5 transition ${
                      guest.sent
                        ? "border-emerald-200 bg-emerald-50/40"
                        : "border-base-orange/20 bg-base-orange-1/50"
                    }`}
                  >
                    {isEditing ? (
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          value={editingName}
                          autoFocus
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEditGuest(guest.id)
                            if (e.key === "Escape") cancelEditGuest()
                          }}
                          className="w-full rounded-lg border border-base-orange bg-white px-3 py-1.5 text-xs focus:outline-none"
                        />
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => saveEditGuest(guest.id)}
                            className="bg-base-orange text-white text-[11px] font-bold py-1.5 px-3 rounded-lg"
                          >
                            Simpan
                          </button>
                          <button
                            type="button"
                            onClick={cancelEditGuest}
                            className="border border-base-font/20 text-base-font/70 bg-white text-[11px] font-semibold py-1.5 px-3 rounded-lg"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-xs font-bold text-base-font truncate">
                              {guest.name}
                            </h3>
                            {guest.sent && (
                              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white flex-shrink-0">
                                Terkirim
                              </span>
                            )}
                          </div>
                          <a
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-base-orange hover:underline break-all"
                          >
                            {link}
                          </a>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditGuest(guest)}
                            title="Edit nama tamu"
                            className="text-[10px] font-semibold text-base-font/60 hover:text-base-orange px-1.5 py-1 rounded hover:bg-base-pink/60 transition"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteGuest(guest)}
                            title="Hapus tamu"
                            aria-label={`Hapus ${guest.name}`}
                            className="text-base-font/45 hover:text-red-600 p-1 rounded hover:bg-red-50 transition"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="M3 6H21M8 6V4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6M19 6L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 6M10 11V17M14 11V17"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}

                    {!isEditing && (
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleShareWA(guest)}
                          className="flex-1 min-w-[100px] bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold py-2 px-3 rounded-lg transition active:scale-[0.98]"
                        >
                          Share WA
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(link, `Link ${guest.name} disalin!`)
                          }
                          className="bg-base-orange hover:bg-base-orange/90 text-white text-[11px] font-bold py-2 px-3 rounded-lg transition active:scale-[0.98]"
                        >
                          Copy Link
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(
                              buildMessage(guest),
                              `Pesan untuk ${guest.name} disalin!`,
                            )
                          }
                          className="border border-base-orange/40 text-base-orange bg-white hover:bg-base-pink/50 text-[11px] font-semibold py-2 px-3 rounded-lg transition active:scale-[0.98]"
                        >
                          Copy Pesan
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSent(guest.id)}
                          className="border border-base-font/15 text-base-font/70 bg-white hover:bg-gray-50 text-[10px] font-semibold py-2 px-2.5 rounded-lg transition"
                        >
                          {guest.sent ? "Batal" : "Terkirim"}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Popup Sukses Tambah Tamu */}
      {addedPopupName && (
        <div
          onClick={() => setAddedPopupName(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl border border-base-orange/15 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5 text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-base-font">
                Tamu Ditambahkan
              </h3>
              <p className="text-xs text-base-font/70 leading-relaxed">
                <span className="font-bold text-base-font">
                  {addedPopupName}
                </span>{" "}
                berhasil ditambahkan ke daftar tamu undangan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAddedPopupName(null)}
              className="w-full py-2 px-3 rounded-xl bg-base-orange hover:bg-base-orange/90 text-white text-xs font-bold transition"
            >
              Oke
            </button>
          </div>
        </div>
      )}

      {/* Popup Konfirmasi Hapus Tamu */}
      {confirmDeleteGuest && (
        <div
          onClick={() => setConfirmDeleteGuest(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl border border-base-orange/15 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5 text-center">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 6H21M8 6V4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6M19 6L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 6M10 11V17M14 11V17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-base-font">Hapus Tamu?</h3>
              <p className="text-xs text-base-font/70 leading-relaxed">
                Yakin mau menghapus{" "}
                <span className="font-bold text-base-font">
                  {confirmDeleteGuest.name}
                </span>{" "}
                dari daftar tamu?
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteGuest(null)}
                className="flex-1 py-2 px-3 rounded-xl border border-base-font/15 text-xs font-semibold text-base-font/75 hover:bg-gray-50 transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup Konfirmasi Cancel / Save Template */}
      {confirmTemplateAction && (
        <div
          onClick={() => setConfirmTemplateAction(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl border border-base-orange/15 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5 text-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto ${
                  confirmTemplateAction === "cancel"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-base-pink text-base-orange"
                }`}
              >
                {confirmTemplateAction === "cancel" ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 9V13M12 17H12.01M10.29 3.86L1.82 18A2 2 0 0 0 3.53 21H20.47A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H16L21 8V19A2 2 0 0 1 19 21Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 21V13H7V21M7 3V8H15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <h3 className="text-sm font-bold text-base-font">
                {confirmTemplateAction === "cancel"
                  ? "Batalkan Perubahan?"
                  : "Simpan Template Pesan?"}
              </h3>
              <p className="text-xs text-base-font/70 leading-relaxed">
                {confirmTemplateAction === "cancel"
                  ? "Perubahan pada template pesan yang belum disimpan akan hilang."
                  : "Template pesan ini akan langsung dipakai untuk semua tombol Share WA dan Copy Pesan."}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmTemplateAction(null)}
                className="flex-1 py-2 px-3 rounded-xl border border-base-font/15 text-xs font-semibold text-base-font/75 hover:bg-gray-50 transition"
              >
                {confirmTemplateAction === "cancel" ? "Lanjut Edit" : "Batal"}
              </button>
              <button
                type="button"
                onClick={handleConfirmTemplateAction}
                className={`flex-1 py-2 px-3 rounded-xl text-white text-xs font-bold transition ${
                  confirmTemplateAction === "cancel"
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "bg-base-orange hover:bg-base-orange/90"
                }`}
              >
                {confirmTemplateAction === "cancel"
                  ? "Ya, Batalkan"
                  : "Ya, Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup Sukses Simpan Template */}
      {templateSavedPopup && (
        <div
          onClick={() => setTemplateSavedPopup(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl border border-base-orange/15 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5 text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-base-font">
                Template Tersimpan
              </h3>
              <p className="text-xs text-base-font/70 leading-relaxed">
                Template pesan undangan berhasil diperbarui.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTemplateSavedPopup(false)}
              className="w-full py-2 px-3 rounded-xl bg-base-orange hover:bg-base-orange/90 text-white text-xs font-bold transition"
            >
              Oke
            </button>
          </div>
        </div>
      )}

      {/* Snackbar Ditandai Terkirim (Bawah, Non-intrusif, Bisa Batal & Close) */}
      {sentSnackbar && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
          <div className="bg-base-font text-white rounded-2xl px-4 py-3 shadow-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
              <p className="text-xs leading-snug truncate">
                <span className="font-bold">{sentSnackbar.name}</span> ditandai
                terkirim
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={undoSentSnackbar}
                className="text-xs font-bold text-amber-300 hover:text-amber-200 bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-lg transition"
              >
                Batal
              </button>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={dismissSentSnackbar}
                className="text-white/60 hover:text-white text-base leading-none px-1.5 py-0.5 rounded transition"
              >
                &times;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification (Copy / Info Ringan) */}
      {toast && !sentSnackbar && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-base-font text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}

export default GuestSharePage
