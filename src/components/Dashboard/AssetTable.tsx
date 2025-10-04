import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, QrCode, Eye, Edit, MoreHorizontal } from "lucide-react";
import { mockAssets } from "@/data/mockAssets";
import { Asset } from "@/types/asset";

const AssetTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredAssets, setFilteredAssets] = useState(mockAssets);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    const filtered = mockAssets.filter(asset =>
      asset.name.toLowerCase().includes(term.toLowerCase()) ||
      asset.id.toLowerCase().includes(term.toLowerCase()) ||
      asset.category.toLowerCase().includes(term.toLowerCase()) ||
      asset.department.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredAssets(filtered);
  };

  const getStatusColor = (status: Asset['status']) => {
    switch (status) {
      case 'active': return 'default';
      case 'maintenance': return 'warning';
      case 'disposed': return 'destructive';
      case 'missing': return 'destructive';
      default: return 'secondary';
    }
  };

  const getConditionColor = (condition: Asset['condition']) => {
    switch (condition) {
      case 'excellent': return 'default';
      case 'good': return 'secondary';
      case 'fair': return 'warning';
      case 'poor': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Asset Inventory</CardTitle>
            <CardDescription>
              Manage and track all your organization's assets
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8 w-64"
              />
            </div>
            <Button>Add Asset</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Condition</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Converted Cost</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div>
                      <div className="font-medium">{asset.name}</div>
                      <div className="text-sm text-muted-foreground">{asset.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{asset.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(asset.status)}>
                      {asset.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getConditionColor(asset.condition)}>
                      {asset.condition}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    ${asset.currentValue.toLocaleString()} {asset.cost} {asset.cost_currency}
                    <div className="text-sm">
                      {asset.cost_converted ? `${asset.cost_converted} ${asset.cost_converted_currency}` : '-'}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {asset.location}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <QrCode className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssetTable;