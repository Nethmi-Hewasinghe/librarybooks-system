using LibraryApi.Data;
using LibraryApi.Dtos;
using LibraryApi.Models;
using Microsoft.EntityFrameworkCore;

namespace LibraryApi.Services;

public class BookService : IBookService
{
    private readonly AppDbContext _db;
    public BookService(AppDbContext db) => _db = db;

    public Task<List<Book>> GetAllAsync() =>
        _db.Books.OrderByDescending(b => b.Id).ToListAsync();

    public Task<Book?> GetByIdAsync(int id) =>
        _db.Books.FirstOrDefaultAsync(b => b.Id == id);

    public async Task<Book> CreateAsync(CreateBookDto dto)
    {
        var book = new Book
        {
            Title = dto.Title.Trim(),
            Author = dto.Author.Trim(),
            Description = dto.Description?.Trim() ?? ""
        };

        _db.Books.Add(book);
        await _db.SaveChangesAsync();
        return book;
    }

    public async Task<bool> UpdateAsync(int id, UpdateBookDto dto)
    {
        var book = await _db.Books.FindAsync(id);
        if (book == null) return false;

        book.Title = dto.Title.Trim();
        book.Author = dto.Author.Trim();
        book.Description = dto.Description?.Trim() ?? "";

        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var book = await _db.Books.FindAsync(id);
        if (book == null) return false;

        _db.Books.Remove(book);
        await _db.SaveChangesAsync();
        return true;
    }
}
