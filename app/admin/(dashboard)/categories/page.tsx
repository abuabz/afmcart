"use client"
import React, { useEffect, useState, useRef } from "react"
import { Plus, Edit, Trash2, Search, Loader2, X, Upload } from "lucide-react"
import { DropZone } from "@/components/admin/drop-zone"
import { useUploadSession } from "@/components/admin/use-upload-session"

export default function AdminCategories() {
  const { track, discard } = useUploadSession()
  const closeModal = () => {
    discard()
    setIsModalOpen(false)
  }
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [catName, setCatName] = useState("")
  const [catImage, setCatImage] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/v1/customer/product-category")
      const json = await res.json()
      if (json.success) {
        setCategories(json.data.productCategories || [])
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const uploadFile = async (file?: File) => {
    if (!file) return

    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        track(data.url)
        setCatImage(data.url)
      } else {
        alert(data.message)
      }
    } catch (err) {
      alert("Failed to upload image")
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    await uploadFile(e.target.files?.[0])
    e.target.value = ""
  }

  const openAddModal = () => {
    setEditingId(null)
    setCatName("")
    setCatImage("")
    setIsModalOpen(true)
  }

  const openEditModal = (cat: any) => {
    setEditingId(cat._id)
    setCatName(cat.M04_category_name)
    setCatImage(cat.M04_image || "")
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    if (!catName.trim()) return alert("Category name is required")
    setIsSaving(true)

    const payload = { M04_category_name: catName, M04_image: catImage }

    try {
      const url = editingId ? `/api/admin/categories/${editingId}` : "/api/admin/categories"
      const method = editingId ? "PUT" : "POST"
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      
      const data = await res.json()
      if (data.success) {
        discard(catImage ? [catImage] : [])
        setIsModalOpen(false)
        fetchCategories()
      } else {
        alert(data.message)
      }
    } catch (err) {
      alert("Failed to save category")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return
    
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" })
      const data = await res.json()
      if (data.success) {
        fetchCategories()
      } else {
        alert(data.message)
      }
    } catch (err) {
      alert("Failed to delete category")
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-2xl uppercase text-avera-ink">Categories</h1>
          <p className="text-slate-500 mt-1">Manage your product categories.</p>
        </div>
        <button onClick={openAddModal} className="bg-avera-ink hover:bg-black text-white px-5 py-2.5 rounded-xl font-bold flex items-center shadow-lg shadow-black/10 transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Add Category
        </button>
      </div>

      <div className="bg-avera-cream rounded-2xl shadow-sm border border-avera-sand overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-avera-linen text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Image</th>
                <th className="px-6 py-4 font-medium">Category Name</th>
                <th className="px-6 py-4 font-medium">Products Count</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-avera-sand">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-avera-ink" />
                    Loading categories...
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No categories found. Click "Add Category" to create one.
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat._id} className="hover:bg-avera-linen/50 transition-colors">
                    <td className="px-6 py-3">
                      <div className="w-12 h-12 rounded-lg bg-avera-linen overflow-hidden border border-avera-sand flex items-center justify-center">
                        {cat.M04_image ? (
                          <img src={cat.M04_image} alt={cat.M04_category_name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-slate-400">No Img</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900">{cat.M04_category_name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="w-6 h-6 rounded-full bg-avera-sand text-avera-ink flex items-center justify-center text-xs font-bold mr-2">
                          {cat.productCount || 0}
                        </span>
                        <span className="text-sm text-slate-600">Products</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button onClick={() => openEditModal(cat)} className="p-2 text-slate-400 hover:text-black hover:bg-avera-linen rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat._id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-avera-cream rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-avera-sand flex justify-between items-center bg-avera-linen/50">
              <h2 className="text-xl font-bold text-slate-900">{editingId ? "Edit Category" : "Add Category"}</h2>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-700 bg-avera-cream rounded-full p-1 border border-avera-sand transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Category Image</label>
                <DropZone onFiles={(f) => uploadFile(f[0])} className="flex items-center gap-4 rounded-2xl">
                  <div className="w-20 h-20 rounded-2xl bg-avera-linen border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden relative">
                    {catImage ? (
                      <>
                        <img src={catImage} alt="Preview" className="w-full h-full object-cover" />
                        <button onClick={() => setCatImage("")} className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <Trash2 className="w-5 h-5 text-white" />
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400 text-xs text-center px-2">No Image</span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-avera-cream border border-avera-sand text-slate-700 rounded-xl text-sm font-bold hover:bg-avera-linen hover:border-slate-300 transition-colors flex items-center"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Image
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                </DropZone>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Category Name</label>
                <input
                  type="text"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Salwar Suits, Maxi Dresses, Co-ord Sets"
                  className="w-full px-4 py-3 bg-avera-linen border border-avera-sand rounded-xl focus:ring-2 focus:ring-avera-sun focus:border-avera-ink outline-none transition-all text-slate-900"
                />
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-avera-sand bg-avera-linen flex justify-end gap-3">
              <button onClick={closeModal} className="px-5 py-2.5 rounded-xl font-bold text-slate-600 bg-avera-cream border border-avera-sand hover:bg-avera-linen transition-colors">
                Cancel
              </button>
              <button 
                onClick={handleSave} 
                disabled={isSaving}
                className="px-5 py-2.5 rounded-xl font-bold text-white bg-avera-ink hover:bg-black flex items-center transition-colors disabled:opacity-70"
              >
                {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingId ? "Save Changes" : "Create Category"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
