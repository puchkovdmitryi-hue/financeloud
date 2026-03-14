import React, { useState } from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Folder, FileText, UploadCloud, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const FOLDERS = [
  'Corporate', 'Financials', 'Forecasts', 'Legal', 
  'Commercial', 'Ownership', 'Debt / Obligations', 'Investor Materials'
];

export function DataRoom() {
  const { currentCompanyId, dataRoomFiles } = useAppStore();
  const [activeFolder, setActiveFolder] = useState<string>('Corporate');
  const [searchQuery, setSearchQuery] = useState('');

  const files = dataRoomFiles.filter(f => f.companyId === currentCompanyId);
  
  const filteredFiles = files.filter(f => 
    (activeFolder === 'All' || f.folder === activeFolder) &&
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col">
      <div className="flex justify-between items-end shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Data Room</h1>
          <p className="text-slate-500 mt-1">Secure document storage and sharing.</p>
        </div>
        <Button><UploadCloud className="h-4 w-4 mr-2" /> Upload File</Button>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Sidebar Folders */}
        <Card className="w-64 shrink-0 overflow-y-auto">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-500">Folders</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1 px-3">
              <button
                onClick={() => setActiveFolder('All')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${activeFolder === 'All' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <Folder className="h-4 w-4" /> All Files
              </button>
              {FOLDERS.map(folder => (
                <button
                  key={folder}
                  onClick={() => setActiveFolder(folder)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${activeFolder === folder ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Folder className="h-4 w-4" /> {folder}
                  <span className="ml-auto text-xs text-slate-400">
                    {files.filter(f => f.folder === folder).length}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Card className="flex-1 flex flex-col min-w-0">
          <CardHeader className="border-b pb-4 shrink-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{activeFolder === 'All' ? 'All Files' : activeFolder}</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                <Input 
                  type="search" 
                  placeholder="Search files..." 
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-white z-10 shadow-sm">
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFiles.length > 0 ? filteredFiles.map(file => (
                  <TableRow key={file.id}>
                    <TableCell className="font-medium flex items-center gap-3">
                      <FileText className="h-4 w-4 text-blue-500" />
                      {file.name}
                    </TableCell>
                    <TableCell className="text-slate-500">{file.size}</TableCell>
                    <TableCell>{file.uploadedBy}</TableCell>
                    <TableCell className="text-slate-500">{file.uploadedAt}</TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-12 text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Folder className="h-12 w-12 text-slate-200 mb-4" />
                        <p>No files found in this folder.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
