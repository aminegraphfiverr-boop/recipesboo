
import { CATEGORY_SHEET_URL } from '../constants';
import { Category, Recipe } from '../types';

// A simple CSV parser
const parseCSV = (text: string): string[][] => {
    return text.split('\n').map(row => row.trim().split(','));
};

export const fetchCategories = async (): Promise<Category[]> => {
    try {
        const response = await fetch(CATEGORY_SHEET_URL);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        const text = await response.text();
        const rows = parseCSV(text);
        
        // Skip header row by starting from index 1
        return rows.slice(1).map(row => ({
            name: row[0] || '',
            imageUrl: row[1] || '',
            sheetUrl: row[2] || '',
        })).filter(cat => cat.name && cat.sheetUrl); // Filter out empty rows
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export const fetchRecipes = async (sheetUrl: string): Promise<Recipe[]> => {
    // Construct the Google Visualization API URL to get JSON output
    try {
        const sheetIdMatch = sheetUrl.match(/\/d\/(.+?)\//);
        const gidMatch = sheetUrl.match(/gid=(\d+)/);

        if (!sheetIdMatch || !gidMatch) {
            throw new Error('Invalid Google Sheet URL for recipes.');
        }
        
        const sheetId = sheetIdMatch[1];
        const gid = gidMatch[1];
        
        const fetchUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&gid=${gid}`;
        
        const response = await fetch(fetchUrl);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        
        const data = await response.text();
        
        // The response is a JSONP format. We need to extract the JSON part.
        const jsonString = data.substring(data.indexOf('(') + 1, data.lastIndexOf(')'));
        const json = JSON.parse(jsonString);

        if (!json.table || !json.table.rows) {
            throw new Error('Invalid JSON structure from Google Sheets API.');
        }

        return json.table.rows.map((row: any) => ({
            title: row.c[0]?.v ?? '',
            imageUrl: row.c[1]?.v ?? '',
            ingredients: row.c[2]?.v ?? '',
            method: row.c[3]?.v ?? '',
            tips: row.c[4]?.v ?? '',
            prepTime: row.c[5]?.v ?? '',
            videoUrl: row.c[6]?.v ?? undefined,
        }));
    } catch (error) {
        console.error('Error fetching recipes:', error);
        throw error;
    }
};
