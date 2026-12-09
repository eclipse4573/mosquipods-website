'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Upload, X } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void
  currentImage: File | null
}

export default function ImageUpload({ onImageSelect, currentImage }: ImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (currentImage) {
      const objectUrl = URL.createObjectURL(currentImage)
      setPreviewUrl(objectUrl)

      return () => {
        URL.revokeObjectURL(objectUrl)
      }
    } else {
      setPreviewUrl(null)
    }
  }, [currentImage])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
    }
  }

  const handleRemove = () => {
    onImageSelect(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if (!previewUrl) {
    return (
      <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-input rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
        <div className="text-center">
          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Click to upload image</p>
          <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileSelect}
        />
      </label>
    )
  }

  return (
    <div className="relative">
      <img
        src={previewUrl || "/placeholder.svg"}
        alt="Preview"
        className="w-full h-48 object-cover rounded-lg"
      />
      <Button
        type="button"
        onClick={handleRemove}
        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 h-8 w-8"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  )
}
