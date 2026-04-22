import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

interface Document {
  id: string;
  file_path: string;
  case_id: string;
  created_at: string;
}

export default function Documents() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDocuments = async () => {
    try {
      const res = await api.get("/documents/");
      setDocuments(res.data);
    } catch {
      toast.error("Failed to load documents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Use a dummy case ID for now since we don't have a case selector built into this upload zone
    const formData = new FormData();
    formData.append("file", file);
    
    // We add case_id to URL params as expected by backend
    setUploading(true);
    try {
      await api.post("/documents/upload?case_id=general-upload-folder", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success("Document uploaded successfully!");
      fetchDocuments();
    } catch (e) {
      toast.error("Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex gap-2 text-xs font-medium text-outline mb-2">
            <span>Global Repository</span>
          </nav>
          <h1 className="text-4xl font-extrabold font-headline tracking-tighter text-primary">Document Vault</h1>
          <p className="text-on-surface-variant mt-1">Unified secure storage for evidence, pleadings, and correspondence.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-full border border-outline-variant/30 text-sm font-semibold text-primary hover:bg-surface-container-low transition-colors cursor-pointer">
            Manage Permissions
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
            {uploading ? 'Uploading...' : 'Upload File'}
          </button>
          <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-8">
          <div 
            className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl p-8 text-center group cursor-pointer hover:border-tertiary transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="bg-surface-container-lowest w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-2xl" data-icon="cloud_upload">cloud_upload</span>
            </div>
            <h4 className="font-bold text-primary mb-1">Drop New Discovery</h4>
            <p className="text-xs text-on-surface-variant">Drag and drop files here, or <span className="text-tertiary font-bold">browse</span></p>
          </div>
          
          {/* Storage Usage */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border-t-4 border-primary shadow-sm border-x border-b border-blue-900/5">
            <h4 className="text-sm font-bold text-primary mb-4">Firm Storage</h4>
            <div className="h-2 bg-surface-container-high rounded-full overflow-hidden mb-3">
              <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[15%]"></div>
            </div>
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-on-surface-variant">1.4 GB used</span>
              <span className="text-primary">20 GB Total</span>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(0,33,71,0.04)] overflow-hidden">
            <div className="overflow-x-auto min-h-[300px]">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/30">
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-outline uppercase tracking-[0.05em]">Document Name</th>
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-outline uppercase tracking-[0.05em]">Upload Date</th>
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-outline uppercase tracking-[0.05em]">Case Entity</th>
                    <th className="px-6 py-4 text-right text-[11px] font-bold text-outline uppercase tracking-[0.05em]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {loading ? (
                    <tr><td colSpan={4} className="text-center py-8"><span className="material-symbols-outlined animate-spin text-primary">sync</span></td></tr>
                  ) : documents.length === 0 ? (
                    <tr><td colSpan={4} className="text-center py-8 text-outline">No documents uploaded yet.</td></tr>
                  ) : (
                    documents
                      .sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                      .map(doc => {
                      const fileName = doc.file_path.split(/[\/\\]/).pop() || 'Unknown File';
                      return (
                        <tr key={doc.id} className="hover:bg-surface-container-low transition-colors cursor-pointer group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <span className="material-symbols-outlined text-secondary" data-icon="description">description</span>
                              <div>
                                <p className="text-sm font-bold text-primary group-hover:text-blue-600 transition-colors">{fileName}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">
                            {new Date(doc.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[10px] bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter truncate max-w-[120px] inline-block">{doc.case_id}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="material-symbols-outlined text-outline hover:text-primary transition-colors cursor-pointer" title="Download Document" data-icon="download">download</button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
